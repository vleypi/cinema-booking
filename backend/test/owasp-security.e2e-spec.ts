import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { DataSource } from 'typeorm';
import { API_PREFIX } from '@/app.setup.js';
import { type ISendMailOptions, MailService } from '@/common/mail/mail.service.js';
import { RedisClient } from '@/common/redis/redis.client.js';
import { addDays, todayIn } from '@/common/time/zoned-time.js';
import { Cinema, DEFAULT_TIMEZONE } from '@/modules/cinemas/entities/cinema.entity.js';
import { AgeRating } from '@/modules/films/age-rating.enum.js';
import { Seat } from '@/modules/halls/entities/seat.entity.js';
import { PAYMENT_CURRENCY, YOOKASSA_WEBHOOK_EVENTS } from '@/modules/payments/payments.constant.js';
import { YooKassaClient } from '@/modules/payments/yookassa.client.js';
import { formatKopecksToRubles } from '@/modules/payments/yookassa.util.js';
import { SessionFormat } from '@/modules/sessions/session-format.enum.js';
import { StaffRole } from '@/modules/staff/staff-role.enum.js';
import { TicketsService } from '@/modules/tickets/tickets.service.js';
import { DEFAULT_TIME_BANDS } from '@/modules/time-bands/time-bands.constant.js';
import { loginAs } from '@test/support/auth.helpers.js';
import { createTestApp } from '@test/support/create-test-app.js';
import { FILMS_URL, filmBody } from '@test/support/film.fixture.js';
import { createHallWithLayout } from '@test/support/hall.fixture.js';
import { createCinema, createStaff } from '@test/support/staff.fixture.js';

describe('OWASP Top 10 Security Hardening (Stage 5)', () => {
  let app: INestApplication;
  let server: ReturnType<INestApplication['getHttpServer']>;
  let cinemaId: string;
  let sessionId: string;
  let seatIds: string[];

  beforeAll(async () => {
    app = await createTestApp();
    server = app.getHttpServer();
    await app.get(RedisClient).flushdb();

    cinemaId = await createCinema(app);
    const dataSource = app.get(DataSource);
    await dataSource.getRepository(Cinema).update({ id: cinemaId }, { isPublished: true });

    const admin = await loginAs(app, await createStaff(app, { role: StaffRole.Admin, cinemaIds: [cinemaId] }));
    const manager = await loginAs(app, await createStaff(app, { role: StaffRole.Manager, cinemaIds: [cinemaId] }));
    await admin.put(`/${API_PREFIX}/cinemas/${cinemaId}/time-bands`).send({ bands: DEFAULT_TIME_BANDS }).expect(200);

    const hall = await createHallWithLayout(admin, cinemaId);
    const seats = await dataSource.getRepository(Seat).find({ where: { layoutId: hall.layoutId }, order: { id: 'ASC' } });
    seatIds = seats.map(({ id }) => id);

    const filmId = (
      await manager
        .post(FILMS_URL)
        .send({ ...filmBody(), title: 'Тест <script>alert(1)</script> & Драма', ageRating: AgeRating.Twelve })
        .expect(201)
    ).body.id;

    const tomorrow = addDays(todayIn(DEFAULT_TIMEZONE), 1);
    sessionId = (
      await manager
        .post(`/${API_PREFIX}/cinemas/${cinemaId}/sessions`)
        .send({ filmId, hallId: hall.hallId, date: tomorrow, time: '19:00', format: SessionFormat.TwoD })
        .expect(201)
    ).body.id;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  afterAll(async () => {
    await app.close();
  });

  it('A05: sets security headers, suppresses X-Powered-By, rejects unknown fields, and hides internal stack traces', async () => {
    const healthRes = await request(server).get(`/${API_PREFIX}/health`).expect(200);
    expect(healthRes.headers['x-powered-by']).toBeUndefined();
    expect(healthRes.headers['x-content-type-options']).toBe('nosniff');
    expect(healthRes.headers['x-frame-options']).toBe('DENY');
    expect(healthRes.headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(healthRes.headers['permissions-policy']).toContain('camera=(self)');

    await request(server)
      .post(`/${API_PREFIX}/auth/login`)
      .send({ login: 'admin', password: 'Password1!', isAdmin: true })
      .expect(400);

    const notFoundRes = await request(server).get(`/${API_PREFIX}/does-not-exist`).expect(404);
    expect(notFoundRes.body).toEqual({ statusCode: 404, message: expect.any(String) });
    expect(JSON.stringify(notFoundRes.body)).not.toContain('at ');
  });

  it('A03: resists SQL injection in catalog search and path traversal / invalid IDs in media endpoint', async () => {
    const sqliRes = await request(server)
      .get(`/${API_PREFIX}/catalog/cinemas/${cinemaId}/films`)
      .query({ search: "' OR 1=1; DROP TABLE film; --" })
      .expect(200);
    expect(sqliRes.body).toEqual([]);

    await request(server).get(`/${API_PREFIX}/media/..%2F..%2Fetc%2Fpasswd`).expect(404);
    await request(server).get(`/${API_PREFIX}/media/1;DROP TABLE film`).expect(404);
  });

  it('A03: escapes HTML characters in ticket and reminder emails when film title contains markup', async () => {
    const email = 'owasp-xss@example.com';
    const { body: order } = await request(server)
      .post(`/${API_PREFIX}/orders`)
      .send({ sessionId, seatIds: [seatIds[0]], email, privacyAccepted: true })
      .expect(201);

    const yooKassaClient = app.get(YooKassaClient);
    const mailService = app.get(MailService);
    const externalId = 'yk-owasp-xss-1';

    vi.spyOn(yooKassaClient, 'createPayment').mockResolvedValueOnce({
      id: externalId,
      status: 'pending',
      amount: { value: formatKopecksToRubles(order.totalAmount), currency: PAYMENT_CURRENCY },
      confirmation: { type: 'redirect', confirmation_url: 'https://yoomoney.ru/checkout/test' },
    });
    await request(server).post(`/${API_PREFIX}/orders/${order.id}/payments`).expect(201);

    vi.spyOn(yooKassaClient, 'getPayment').mockResolvedValue({
      id: externalId,
      status: 'succeeded',
      amount: { value: formatKopecksToRubles(order.totalAmount), currency: PAYMENT_CURRENCY },
      captured_at: '2026-12-19T12:00:00.000Z',
    });

    const mailSpy = vi.spyOn(mailService, 'sendMail');
    await request(server)
      .post(`/${API_PREFIX}/payments/yookassa/webhook`)
      .send({ event: YOOKASSA_WEBHOOK_EVENTS.paymentSucceeded, object: { id: externalId } })
      .expect(200);

    const ticketEmail = mailSpy.mock.calls[0][0] as ISendMailOptions;
    expect(ticketEmail.html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(ticketEmail.html).not.toContain('<script>');

    mailSpy.mockClear();
    await expect(app.get(TicketsService).sendSessionReminderEmail(order.id)).resolves.toBe(true);
    const reminderEmail = mailSpy.mock.calls[0][0] as ISendMailOptions;
    expect(reminderEmail.html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(reminderEmail.html).not.toContain('<script>');
  });

  it('A01/A07: enforces HttpOnly SameSite=Lax cookies and ignores Authorization Bearer header', async () => {
    const creds = await createStaff(app, { role: StaffRole.Cashier, cinemaIds: [cinemaId] });
    const loginRes = await request(server)
      .post(`/${API_PREFIX}/auth/login`)
      .send({ login: creds.login, password: creds.password })
      .expect(200);

    const setCookies = (loginRes.headers['set-cookie'] as unknown as string[]) ?? [];
    expect(setCookies.some((cookie) => cookie.startsWith('staff_access=') && cookie.includes('HttpOnly') && cookie.includes('SameSite=Lax'))).toBe(true);
    expect(setCookies.some((cookie) => cookie.startsWith('staff_refresh=') && cookie.includes('HttpOnly') && cookie.includes('SameSite=Lax'))).toBe(true);

    const accessCookie = setCookies.find((cookie) => cookie.startsWith('staff_access=')) ?? '';
    const tokenValue = accessCookie.split(';')[0]?.split('=')[1] ?? '';

    await request(server)
      .get(`/${API_PREFIX}/auth/me`)
      .set('Authorization', `Bearer ${tokenValue}`)
      .expect(401);
  });
});
