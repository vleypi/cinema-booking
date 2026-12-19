import type { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { API_PREFIX } from '@/app.setup.js';
import { AUTH_COOKIE_NAMES } from '@/modules/auth/auth.constant.js';
import { CUSTOMER_COOKIE_NAMES } from '@/modules/customers/customers.constant.js';

const SWAGGER_PATH = `${API_PREFIX}/docs`;
const SWAGGER_TITLE = 'ИС «Луч» API';
const SWAGGER_DESCRIPTION =
  'Серверное API информационной системы продажи билетов и управления сетью кинотеатров «Луч». ' +
  'Аутентификация персонала и зрителей выполняется через HttpOnly cookie (staff_access / customer_access).';
const SWAGGER_VERSION = '1.0';

export const setupSwagger = (app: INestApplication): void => {
  const config = new DocumentBuilder()
    .setTitle(SWAGGER_TITLE)
    .setDescription(SWAGGER_DESCRIPTION)
    .setVersion(SWAGGER_VERSION)
    .addCookieAuth(AUTH_COOKIE_NAMES.access, { type: 'apiKey', in: 'cookie', name: AUTH_COOKIE_NAMES.access }, 'staff-cookie')
    .addCookieAuth(CUSTOMER_COOKIE_NAMES.access, { type: 'apiKey', in: 'cookie', name: CUSTOMER_COOKIE_NAMES.access }, 'customer-cookie')
    .build();

  SwaggerModule.setup(SWAGGER_PATH, app, () => SwaggerModule.createDocument(app, config));
};
