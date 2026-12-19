import { HOUR_MS } from '@/common/time/zoned-time.js';
import { OrderStatus } from '@/modules/orders/order-status.enum.js';
import { TicketStatus } from '@/modules/orders/ticket-status.enum.js';
import { SessionStatus } from '@/modules/sessions/session-status.enum.js';
import {
  calculateSessionReminderDelayMs,
  type IReminderCandidateOrder,
  isOrderEligibleForSessionReminder,
} from '@/modules/tickets/session-reminder.util.js';

const NOW = new Date('2026-12-20T10:00:00.000Z');

const createCandidate = (overrides: Partial<IReminderCandidateOrder> = {}): IReminderCandidateOrder => ({
  contactEmail: 'viewer@example.com',
  status: OrderStatus.Paid,
  session: {
    status: SessionStatus.Scheduled,
    startsAt: new Date(NOW.getTime() + 5 * HOUR_MS),
  },
  tickets: [{ status: TicketStatus.Active }],
  ...overrides,
});

describe('session-reminder.util', () => {
  it('calculates delay for three hours before session start', () => {
    const startsAt = new Date(NOW.getTime() + 5 * HOUR_MS);

    expect(calculateSessionReminderDelayMs(startsAt, NOW)).toBe(2 * HOUR_MS);
  });

  it('returns null when less than or equal to three hours remain before session start', () => {
    expect(calculateSessionReminderDelayMs(new Date(NOW.getTime() + 3 * HOUR_MS), NOW)).toBeNull();
    expect(calculateSessionReminderDelayMs(new Date(NOW.getTime() + HOUR_MS), NOW)).toBeNull();
    expect(calculateSessionReminderDelayMs(new Date(NOW.getTime() - HOUR_MS), NOW)).toBeNull();
  });

  it('allows reminders for paid and partially refunded orders with active tickets on scheduled future sessions', () => {
    expect(isOrderEligibleForSessionReminder(createCandidate(), NOW)).toBe(true);
    expect(
      isOrderEligibleForSessionReminder(
        createCandidate({
          status: OrderStatus.PartiallyRefunded,
          tickets: [{ status: TicketStatus.Refunded }, { status: TicketStatus.Active }],
        }),
        NOW,
      ),
    ).toBe(true);
  });

  it('rejects orders without email, refunded orders, cancelled sessions, started sessions, or orders without active tickets', () => {
    expect(isOrderEligibleForSessionReminder(createCandidate({ contactEmail: null }), NOW)).toBe(false);
    expect(isOrderEligibleForSessionReminder(createCandidate({ status: OrderStatus.Refunded }), NOW)).toBe(false);
    expect(isOrderEligibleForSessionReminder(createCandidate({ status: OrderStatus.PendingPayment }), NOW)).toBe(false);
    expect(
      isOrderEligibleForSessionReminder(
        createCandidate({ session: { status: SessionStatus.Cancelled, startsAt: new Date(NOW.getTime() + 5 * HOUR_MS) } }),
        NOW,
      ),
    ).toBe(false);
    expect(
      isOrderEligibleForSessionReminder(
        createCandidate({ session: { status: SessionStatus.Scheduled, startsAt: new Date(NOW.getTime() - 1_000) } }),
        NOW,
      ),
    ).toBe(false);
    expect(
      isOrderEligibleForSessionReminder(
        createCandidate({ tickets: [{ status: TicketStatus.Refunded }, { status: TicketStatus.Used }] }),
        NOW,
      ),
    ).toBe(false);
  });
});
