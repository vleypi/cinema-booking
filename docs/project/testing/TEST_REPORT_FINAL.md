Финальный отчет: REPORT_KR4.pdf# Итоговый отчет о тестировании ИС «Луч»

**Дисциплина:** Создание программного обеспечения  
**Проект:** Информационная система продажи билетов и управления сетью кинотеатров «Луч»  
**Репозиторий:** https://github.com/vleypi/cinema-booking  
**Исполнители:** студенты группы ЭФБО-09-24 Парфенов В.О., Самарцев Р., Кекелашвили И., Бакиев Р.  
**Принял преподаватель:** Таслицкий Д.А.  
**Дата проведения итоговой проверки:** 19.12.2026

## 1. Общие сведения

Итоговое тестирование выполнено в рамках этапа 5 плана-графика (задачи 5.3–5.7). Объектом проверки является полная система в составе серверного API (`backend`), клиентского веб-приложения (`frontend/cinema`), приложения персонала (`frontend/crm`), общей библиотеки (`frontend/shared`) и конфигурации Docker Compose (`docker/`).

Тестирование охватывает все функциональные требования с приоритетом Must и Should (`FR-S01–FR-S03`, `FR-A01–FR-A05`, `FR-M01–FR-M05`, `FR-C01–FR-C13`, `FR-K01–FR-K04`, `FR-T01–FR-T03`), бизнес-правила (`BR-01–BR-28`), нефункциональные требования (`NFR-01–NFR-21`), требования безопасности раздела 7.2 ТЗ и чек-лист OWASP Top 10 (2021).

Таблица 1 – Тестовое окружение

| Компонент | Версия |
|---|---|
| Операционная система | macOS (Apple Silicon) |
| Node.js / pnpm | 24.x / 12.4.1 |
| PostgreSQL / Redis | 17-alpine / 8-alpine (Docker) |
| MailHog | latest (Docker, SMTP 1025, UI 8025) |
| NestJS / TypeORM | 12.x / 1.1.2 |
| Next.js | 16.5.3 |
| Vitest / Playwright | 4.1.12 / Chromium (headless) |

## 2. Сводные результаты регрессионного тестирования

Таблица 2 – Результаты автоматизированных и ручных проверок

| Вид проверки | Команда запуска | Результат |
|---|---|---|
| Модульные тесты серверной части | `pnpm --filter backend test` | 15 файлов, 58/58 пройдено |
| Интеграционные, security и OWASP e2e-тесты API | `pnpm test:e2e` | 22 файла, 433/433 пройдено |
| Покрытие кода серверной части (v8) | `pnpm --filter backend exec vitest run --coverage` | 95,08% строк (93,92% операторов, 94,49% функций) |
| Сквозные браузерные тесты (клиент и CRM) | `pnpm --filter cinema test:playwright` | 7/7 сценариев пройдено |
| Статический анализ, типы и сборка монорепозитория | `pnpm check` | 10/10 задач пройдено |
| Аудит production-зависимостей | `pnpm audit --prod` | 0 critical, 0 high (4 moderate) |
| Запуск системы в Docker Compose | `docker compose -f docker/docker-compose.yml up -d --build` | Все 6 сервисов запущены, `backend` healthy |
| Документация OpenAPI Swagger | `GET /api/docs-json` | 60 маршрутов, 100% операций с описанием |
| Открытые дефекты критической и высокой серьёзности | — | 0 |

Таблица 3 – Покрытие модулей серверного API автотестами

| Модуль | Покрытие строк, % |
|---|---|
| `cinemas`, `halls`, `health`, `media`, `time-bands` | 100,0 |
| `auth` | 99,1 |
| `catalog`, `customers` | 98,6 |
| `staff` | 98,2 |
| `reports` | 97,3 |
| `sessions` | 97,2 |
| `films` | 96,6 |
| `orders` | 95,2 |
| `box-office` | 92,5 |
| `refunds` | 91,4 |
| `tickets` | 87,7 |
| `audit` | 85,7 |
| `payments` | 70,9 |
| **Итого по серверной части (`All files`)** | **95,08** |

## 3. Проверка безопасности по OWASP Top 10 (2021)

Таблица 4 – Матрица проверки по OWASP Top 10

| Категория OWASP | Реализованные меры защиты | Подтверждение проверкой | Статус |
|---|---|---|---|
| A01 Broken Access Control | `AuthGuard` и `permissions.ts`, проверка `:cinemaId`, защита IDOR на заказах/PDF/QR, запрет Open Redirect (`resolveSafeRedirect`), ограничение при временном пароле | `endpoint-access.e2e-spec.ts` (203 теста), `access-control.e2e-spec.ts`, `stage-4-security.e2e-spec.ts`, `owasp-security.e2e-spec.ts` | Пройдено |
| A02 Cryptographic Failures | Argon2id для паролей, `HttpOnly` + `SameSite=Lax` cookie, HMAC-SHA256 + `timingSafeEqual` для QR-кодов и токенов возврата | `password.spec.ts`, `ticket-qr.util.spec.ts`, `refund-token.util.spec.ts`, `owasp-security.e2e-spec.ts` | Пройдено |
| A03 Injection | Параметризованные запросы TypeORM, строгий `ParseIdPipe` (`404` на SQLi и path traversal), HTML-экранирование `escapeHtml` в письмах | `html-escape.util.spec.ts`, `owasp-security.e2e-spec.ts`, статический анализ кода | Пройдено |
| A04 Insecure Design | Атомарная бронь в Redis (TTL 10 мин) + уникальные ограничения в PostgreSQL, лимит 5 мест онлайн, перерыв 15 мин, окно контроля 30 мин, одноразовый токен возврата | `booking-payments-security.e2e-spec.ts`, `orders.e2e-spec.ts`, `ticket-checkin.e2e-spec.ts`, `refunds.e2e-spec.ts` | Пройдено |
| A05 Security Misconfiguration | Отключён `X-Powered-By`, выставлены `X-Content-Type-Options: nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`; `ValidationPipe` (`whitelist`, `forbidNonWhitelisted`); `AllExceptionsFilter` скрывает стек ошибок | `owasp-security.e2e-spec.ts`, `app.e2e-spec.ts`, проверка заголовков HTTP | Пройдено |
| A06 Vulnerable and Outdated Components | Обновлён `next` до `16.5.3`, пропатчены транзитивные `multer`, `follow-redirects`, `cross-spawn` | `pnpm audit --prod`: 0 critical, 0 high | Пройдено |
| A07 Identification and Authentication Failures | Rate-limiting входа (блокировка на 15 мин после 5 ошибок) и OTP, ротация refresh-токена, принудительная смена временного пароля, запрет `Authorization: Bearer` | `auth.e2e-spec.ts`, `customers.e2e-spec.ts`, `owasp-security.e2e-spec.ts` | Пройдено |
| A08 Software and Data Integrity Failures | Верификация webhook ЮKassa обратным запросом к API ЮKassa, идемпотентность оплаты и возвратов, проверка подписи QR-кода | `payments.e2e-spec.ts`, `booking-payments-security.e2e-spec.ts`, `stage-4-security.e2e-spec.ts` | Пройдено |
| A09 Security Logging and Monitoring Failures | `AuditService` логирует операции персонала с состоянием до и после; пароли, OTP-коды и токены исключены из логов и ответов API | `cancel-reports-audit.e2e-spec.ts`, `auth.e2e-spec.ts` | Пройдено |
| A10 Server-Side Request Forgery (SSRF) | Пользовательские URL на сервере не запрашиваются; исходящие запросы идут только на фиксированный хост ЮKassa и локальный SMTP/Redis | Ручной аудит исходного кода, `media.service.ts`, `yookassa.client.ts` | Пройдено |

## 4. Дефекты, выявленные и исправленные на этапе 5

Таблица 5 – Реестр дефектов этапа 5

| № | Серьёзность | Описание дефекта | Исправление | Статус |
|---|---|---|---|---|
| 1 | Критическая | 4 critical и 2 high CVE в `next@16.3.5` по данным `pnpm audit --prod` | Обновлены `next` и `eslint-config-next` до `16.5.3` в `pnpm-workspace.yaml` | Исправлен |
| 2 | Высокая | Уязвимости high/critical в транзитивных `multer`, `follow-redirects`, `cross-spawn` | Добавлены `overrides` в `pnpm-workspace.yaml`, пересобран `pnpm-lock.yaml` | Исправлен |
| 3 | Средняя | Отсутствие защитных HTTP-заголовков и наличие `X-Powered-By` в Express и Next.js | Отключён `X-Powered-By`, добавлены security headers в `app.setup.ts` и `next.config.mjs` | Исправлен |
| 4 | Средняя | Отсутствие HTML-экранирования названий фильмов и залов в HTML-шаблонах писем | Добавлена утилита `escapeHtml` и применена в `tickets.service.ts` и `refunds.service.ts` | Исправлен |
| 5 | Низкая | Раздельные функции проверки `?next=` без блокировки `/\` в `cinema` и `crm` | Вынесена общая функция `resolveSafeRedirect` в `@luch/shared/lib` | Исправлен |
| 6 | Низкая | В 70 операциях OpenAPI Swagger отсутствовали описания `summary` и схемы cookie | Обновлён `setup-swagger.ts`, добавлены `@ApiOperation` на всех 18 контроллерах | Исправлен |

## 5. Заключение

Регрессионное тестирование и аудит по OWASP Top 10 завершены. Все 491 автотест серверного API, 7 сквозных браузерных сценариев Playwright и 10 задач статического анализа и сборки пройдены. Критические и высокие дефекты устранены. Информационная система «Луч» соответствует требованиям технического задания и готова к защите.
