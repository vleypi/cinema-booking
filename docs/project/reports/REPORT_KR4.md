# Отчет по контрольной работе № 4

**Дисциплина:** Создание программного обеспечения  
**Проект:** Информационная система продажи билетов и управления сетью кинотеатров «Луч»  
**Репозиторий:** https://github.com/vleypi/cinema-booking  
**Выполнили:** студенты группы ЭФБО-09-24 Парфенов В.О., Самарцев Р., Кекелашвили И., Бакиев Р.  
**Принял преподаватель:** Таслицкий Д.А.  
**Год:** 2026

## 1. Общие сведения о проекте и контрольной работе № 4

В рамках контрольной работы № 4 выполнен заключительный этап 5 плана-графика «Готовая протестированная система с документацией» (задачи 5.1–5.8). На данном этапе реализованы требования с приоритетом Should (`FR-C11`, `FR-C12`, `FR-C13`), проведены регрессионное тестирование и аудит безопасности по OWASP Top 10, устранены выявленные дефекты, проверен запуск системы одной командой в Docker Compose и оформлен полный комплект проектной документации.

Исходный код, автотесты, Docker-конфигурация и проектная документация размещены в репозитории GitHub: `https://github.com/vleypi/cinema-booking`.

Таблица 1 – Состав команды и распределение ролей

| Участник | Группа | Роль в проекте | Вклад на этапе 5 |
|---|---|---|---|
| Парфенов В.О. | ЭФБО-09-24 | Руководитель команды, технический аналитик | Исправление дефектов OWASP, документация API (Swagger), руководство персонала, актуализация плана-графика |
| Самарцев Р. | ЭФБО-09-24 | Разработчик клиентской части | Поиск фильма (`FR-C13`), раздел «Скоро в прокате» (`FR-C12`), защита open-redirect, заголовки Next.js, обновление `README.md` |
| Кекелашвили И. | ЭФБО-09-24 | Разработчик серверной части | Напоминания о сеансе за 3 часа (`FR-C11`), HTML-экранирование писем, заголовки API, проверка запуска Docker Compose |
| Бакиев Р. | ЭФБО-09-24 | Инженер по тестированию | Регрессия, аудит OWASP Top 10, тесты `owasp-security.e2e-spec.ts` и Playwright, итоговый отчёт о тестировании |

## 2. Выполнение этапа 5 и сводный статус проекта

Все пять этапов плана-графика (`docs/project/PLAN.pdf`) завершены.

Таблица 2 – Сводный статус этапов плана-графика

| Этап | Наименование | Задачи | Статус |
|---|---|---|---|
| Этап 1 | Проектирование, ТЗ, ER-диаграмма и каркас монорепозитория | 1.1–1.7 | Выполнен |
| Этап 2 | Серверное API и CRM управления кинотеатром | 2.1–2.11 | Выполнен |
| Этап 3 | API и клиентское приложение для покупки билетов | 3.1–3.10 | Выполнен |
| Этап 4 | Касса, контроль входа, возвраты, отчёты и журнал аудита | 4.1–4.9 | Выполнен |
| Этап 5 | Требования Should, регрессия, OWASP Top 10, документация и подготовка к защите | 5.1–5.8 | Выполнен |

Таблица 3 – Выполнение задач этапа 5

| Задача | Содержание | Результат |
|---|---|---|
| 5.1 | Напоминание о сеансе (`FR-C11`) и API «Скоро в прокате» (`FR-C12`) | Отложенная задача BullMQ за 3 часа до сеанса с проверкой статуса билетов и сеанса и отменой при возврате; `GET /api/catalog/films/coming-soon` |
| 5.2 | Раздел «Скоро в прокате» (`FR-C12`) и поиск фильма (`FR-C13`) | Виджет `ComingSoon` с датой начала проката; поиск в `Afisha` без учёта регистра с debounce 250 мс, очисткой и пустым состоянием |
| 5.3 | Регрессионное тестирование и аудит по OWASP Top 10 | Пройдены 491 тест API, 7 сценариев Playwright, аудит `pnpm audit --prod` и проверка категорий A01–A10 |
| 5.4 | Исправление критических и высоких дефектов | Обновлён `next` до `16.5.3`, пропатчены `multer`, `follow-redirects`, `cross-spawn` (0 critical / 0 high); добавлены security headers и `escapeHtml` |
| 5.5 | Проверка запуска одной командой в Docker Compose | Успешная сборка и старт 6 сервисов (`backend` healthy, `cinema`, `crm`, `postgres`, `redis`, `mailhog`), пройдены все 7 тестов Playwright |
| 5.6 | `README.md`, руководство персонала и документация API | Обновлён `README.md`, подготовлено `docs/project/guides/STAFF_GUIDE.pdf`, документированы все 60 маршрутов / 70 операций Swagger |
| 5.7 | Итоговый отчёт о тестировании | Подготовлены `docs/project/testing/TEST_REPORT_FINAL.md` и `TEST_REPORT_FINAL.pdf` |
| 5.8 | Демонстрационный сценарий и финализация плана | Подготовлены `docs/project/guides/DEMO_SCENARIO.pdf`, отчёт КР4 и обновлён `docs/project/PLAN.pdf` |

## 3. Демонстрация результатов этапа 5 и работоспособности системы

1. Афиша с полем поиска фильмов (`docs/images/cinema-afisha.png`).
2. Поиск фильма по части названия без учёта регистра (`FR-C13`, `docs/images/cinema-search.png`).
3. Понятное сообщение при отсутствии результатов поиска (`FR-C13`, `docs/images/cinema-search-empty.png`).
4. Раздел «Скоро в прокате» с датой начала проката (`FR-C12`, `docs/images/cinema-coming-soon.png`).
5. Интерактивная документация OpenAPI Swagger с 60 маршрутами и cookie-авторизацией (`docs/images/api-swagger.png`).
6. Онлайн-оплата заказа через ЮKassa (`docs/images/cinema-yookassa.png`).
7. Электронный PDF-билет с подписанным QR-кодом (`docs/images/cinema-ticket-pdf.png`).
8. Письмо с билетами и вложенным PDF в MailHog (`docs/images/cinema-mailhog-tickets.png`).
9. Касса в приложении персонала (`docs/images/crm-box-office.png`).
10. QR-сканер контролёра: успешная проверка («Проход разрешён», `docs/images/crm-scanner-pass.png`).

## 4. Проверка безопасности по OWASP Top 10 и исправление дефектов

Таблица 4 – Матрица соответствия OWASP Top 10 (2021)

| Категория | Меры защиты | Проверка | Статус |
|---|---|---|---|
| A01 Broken Access Control | RBAC (`AuthGuard`, `permissions.ts`), проверка `:cinemaId`, защита IDOR, `resolveSafeRedirect`, блокировка при временном пароле | `endpoint-access` (203 теста), `stage-4-security`, `owasp-security` | Пройдено |
| A02 Cryptographic Failures | Argon2id, `HttpOnly` + `SameSite=Lax` cookie, HMAC-SHA256 + `timingSafeEqual` для QR и токенов возврата | `password.spec`, `ticket-qr.util.spec`, `refund-token.util.spec` | Пройдено |
| A03 Injection | Параметризованные запросы TypeORM, `ParseIdPipe` (`404` на SQLi и path traversal), `escapeHtml` в HTML-письмах | `html-escape.util.spec`, `owasp-security.e2e-spec` | Пройдено |
| A04 Insecure Design | Бронь Redis (10 мин) + уникальные ограничения БД, лимит 5 мест онлайн, перерыв 15 мин, окно входа 30 мин, одноразовый токен возврата | `booking-payments-security`, `orders`, `ticket-checkin`, `refunds` | Пройдено |
| A05 Security Misconfiguration | Отключён `X-Powered-By`, выставлены `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`; `ValidationPipe` (`forbidNonWhitelisted`); скрытие стека ошибок | `owasp-security.e2e-spec`, проверка HTTP-заголовков на Docker-стеке | Пройдено |
| A06 Vulnerable Components | Обновление `next` до `16.5.3` и `overrides` для `multer`, `follow-redirects`, `cross-spawn` | `pnpm audit --prod`: 0 critical, 0 high | Пройдено |
| A07 Authentication Failures | Rate-limit логина (блокировка на 15 мин после 5 ошибок) и OTP, ротация refresh-токена, запрет `Authorization: Bearer` | `auth.e2e-spec`, `customers.e2e-spec`, `owasp-security.e2e-spec` | Пройдено |
| A08 Integrity Failures | Верификация webhook ЮKassa запросом к API ЮKassa, идемпотентность платежей и возвратов, подпись QR | `payments.e2e-spec`, `booking-payments-security` | Пройдено |
| A09 Logging Failures | `AuditService` фиксирует критические операции персонала; пароли, OTP и токены исключены из логов и ответов API | `cancel-reports-audit.e2e-spec`, `auth.e2e-spec` | Пройдено |
| A10 SSRF | Сервер не запрашивает URL от пользователя; исходящие запросы ограничены хостом ЮKassa и локальным SMTP/Redis | Аудит `media.service.ts` и `yookassa.client.ts` | Пройдено |

Таблица 5 – Дефекты, выявленные и исправленные на этапе 5

| № | Серьёзность | Дефект | Исправление |
|---|---|---|---|
| 1 | Критическая | 4 critical и 2 high CVE в `next@16.3.5` | Обновление `next` и `eslint-config-next` до `16.5.3` |
| 2 | Высокая | Уязвимости в `multer`, `follow-redirects`, `cross-spawn` | Добавлены `overrides` в `pnpm-workspace.yaml` |
| 3 | Средняя | Отсутствие security headers и заголовок `X-Powered-By` | Отключён `X-Powered-By`, добавлены заголовки в `app.setup.ts` и `next.config.mjs` |
| 4 | Средняя | Отсутствие HTML-экранирования в HTML-письмах | Добавлена утилита `escapeHtml` в `tickets.service.ts` и `refunds.service.ts` |
| 5 | Низкая | Раздельные проверки `?next=` без блокировки `/\` | Вынесена общая функция `resolveSafeRedirect` в `@luch/shared/lib` |
| 6 | Низкая | 70 операций Swagger без `summary` и cookie-схем | Обновлён `setup-swagger.ts` и добавлены `@ApiOperation` на 18 контроллерах |

## 5. Итоговые результаты тестирования и состав документации

Таблица 6 – Итоговые метрики качества и тестирования

| Проверка | Команда | Результат |
|---|---|---|
| Модульные тесты бэкенда | `pnpm --filter backend test` | 15 файлов, 58/58 пройдено |
| Интеграционные, security и OWASP e2e-тесты API | `pnpm test:e2e` | 22 файла, 433/433 пройдено |
| Покрытие кода серверной части (v8) | `pnpm --filter backend exec vitest run --coverage` | 95,08% строк (491/491 тест) |
| Сквозные браузерные тесты Playwright | `pnpm --filter cinema test:playwright` | 7/7 сценариев пройдено |
| Линтер, проверка типов и сборка монорепозитория | `pnpm check` | 10/10 задач пройдено |
| Аудит production-зависимостей | `pnpm audit --prod` | 0 critical, 0 high |
| Документация OpenAPI Swagger | `GET /api/docs-json` | 60 маршрутов, 70 операций, 0 без `summary` |
| Открытые дефекты критической и высокой серьёзности | — | 0 |

Таблица 7 – Структура проектной документации (`docs/project/`)

| Путь | Содержание |
|---|---|
| `docs/project/TZ.pdf`, `TZ.md` | Техническое задание |
| `docs/project/ER.pdf` | ER-диаграмма базы данных |
| `docs/project/PLAN.pdf` | План-график с отметками выполнения этапов 1–5 |
| `docs/project/reports/REPORT_KR3.pdf`, `REPORT_KR4.pdf` | Отчёты по контрольным работам № 3 и № 4 |
| `docs/project/testing/TEST_REPORT_STAGE_2–4.md`, `TEST_REPORT_FINAL.pdf` | Отчёты о тестировании этапов и итоговый отчёт с OWASP Top 10 |
| `docs/project/guides/STAFF_GUIDE.pdf`, `DEMO_SCENARIO.pdf` | Руководство пользователя для персонала и демонстрационный сценарий защиты |

## 6. Заключение

Все пять этапов плана-графика информационной системы «Луч» завершены. Требования технического задания с приоритетом Must и Should выполнены, аудит по OWASP Top 10 и регрессионное тестирование пройдены (491 тест API с покрытием 95,08%, 7 сквозных тестов Playwright, 0 critical и 0 high уязвимостей), запуск в Docker Compose проверен. Полный код и документация размещены в репозитории `https://github.com/vleypi/cinema-booking`.
