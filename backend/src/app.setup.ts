import type { INestApplication } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import type { NextFunction, Request, Response } from 'express';

export const API_PREFIX = 'api';

const SECURITY_HEADERS: ReadonlyArray<readonly [string, string]> = [
  ['X-Content-Type-Options', 'nosniff'],
  ['X-Frame-Options', 'DENY'],
  ['Referrer-Policy', 'strict-origin-when-cross-origin'],
  ['Permissions-Policy', 'camera=(self), microphone=(), geolocation=()'],
];

const applySecurityHeaders = (_req: Request, res: Response, next: NextFunction): void => {
  for (const [header, value] of SECURITY_HEADERS) {
    res.setHeader(header, value);
  }
  next();
};

export const configureApp = (app: INestApplication): INestApplication => {
  const httpInstance = app.getHttpAdapter().getInstance() as { disable?: (setting: string) => void };
  httpInstance.disable?.('x-powered-by');

  return app.setGlobalPrefix(API_PREFIX).use(cookieParser()).use(applySecurityHeaders);
};
