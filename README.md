# cinema booking

Система продажи билетов и управления кинотеатрами. Подходит для одного кинотеатра и для целой сети: у каждого свои залы, цены, расписание и сотрудники.

## О приложении

Система состоит из сайта для зрителей, приложения персонала и серверного API. Конкретный кинотеатр подключается настройкой, в качестве примера используется сеть кинотеатров «Луч».

Зритель смотрит афишу, ищет фильмы по названию, просматривает раздел «Скоро в прокате» и расписание, выбирает места на схеме зала, оплачивает заказ картой через ЮKassa и получает билеты в PDF с QR-кодом на почту (а за 3 часа до сеанса — письмо-напоминание). Регистрация не нужна: личный кабинет открывается по одноразовому шестизначному коду из письма. В кабинете видны заказы, доступны QR-коды, скачивание PDF и возврат билетов до начала сеанса. На время оплаты места бронируются на 10 минут, поэтому одно место не продаётся дважды.

Сотрудники работают в приложении персонала (CRM) на компьютере и на телефоне. Администратор сети добавляет кинотеатры и назначает администраторов, администратор кинотеатра ведёт сотрудников, залы, ценовые зоны, временные интервалы и просматривает журнал аудита. Залы собираются в редакторе схем: ряды, кресла, диваны на двоих, места для кресел-колясок и проходы. Менеджер ведёт каталог фильмов с постерами, расписание сеансов без пересечений по залам, отменяет сеансы с массовым возвратом и смотрит отчёты по выручке и заполняемости. Кассир продаёт билеты без ограничения на 5 мест, печатает бланки A4 и чеки 80 мм, ищет заказы и оформляет возвраты. Контролёр сканирует QR-коды камерой телефона или вводит 10-символьный код вручную и сразу видит статус прохода.

Права сотрудников зависят от роли и действуют только в тех кинотеатрах, к которым они привязаны.

Серверная часть написана на NestJS с TypeORM, PostgreSQL, Redis и BullMQ, оба веб-приложения — на Next.js 16 с TanStack Query и Tailwind CSS. Всё лежит в одном монорепозитории на pnpm и Turborepo.

## Интерфейс

### Клиентское приложение (сайт для зрителей)

**Главная страница**

![Главная страница](docs/images/cinema-home.png)

**Афиша**

![Афиша](docs/images/cinema-afisha.png)

**Поиск фильма по части названия**

![Поиск фильма](docs/images/cinema-search.png)

**Раздел «Скоро в прокате»**

![Скоро в прокате](docs/images/cinema-coming-soon.png)

**Расписание сеансов**

![Расписание сеансов](docs/images/cinema-schedule.png)

**Карточка фильма**

![Карточка фильма](docs/images/cinema-film.png)

**Выбор мест на схеме зала**

![Выбор мест на схеме зала](docs/images/cinema-seats.png)

**Оформление заказа**

![Оформление заказа](docs/images/cinema-checkout.png)

**Оплата заказа через ЮKassa**

![Оплата через ЮKassa](docs/images/cinema-yookassa.png)

**Электронный билет в формате PDF с QR-кодом**

![PDF-билет с QR-кодом](docs/images/cinema-ticket-pdf.png)

**Вход в личный кабинет: ввод почты**

![Вход по почте](docs/images/cinema-login.png)

**Вход в личный кабинет: ввод одноразового OTP-кода**

![Ввод OTP-кода](docs/images/cinema-login-otp.png)

**Почтовый сервер MailHog: письмо с одноразовым кодом**

![Письмо с OTP-кодом в MailHog](docs/images/cinema-mailhog.png)

**Почтовый сервер MailHog: письмо с электронными билетами и PDF**

![Письмо с билетами в MailHog](docs/images/cinema-mailhog-tickets.png)

**Личный кабинет зрителя**

![Личный кабинет](docs/images/cinema-cabinet.png)

**Страница «О нас», кинотеатры сети и частые вопросы**

![О нас](docs/images/cinema-about.png)

### Приложение персонала (CRM)

**Авторизация сотрудника**

![Вход в CRM](docs/images/crm-login.png)

**Управление кинотеатрами сети**

![Кинотеатры](docs/images/crm-cinemas.png)

**Список залов кинотеатра**

![Залы](docs/images/crm-halls.png)

**Конструктор схемы зала и ценовых зон**

![Конструктор схемы зала](docs/images/crm-hall-editor.png)

**Каталог фильмов**

![Каталог фильмов](docs/images/crm-films.png)

**Временные пояса и тарифы**

![Тарифы и цены](docs/images/crm-prices.png)

**Расписание сеансов**

![Расписание сеансов в CRM](docs/images/crm-schedule.png)

**Управление персоналом и ролями**

![Сотрудники](docs/images/crm-staff.png)

**Касса: продажа билетов без лимита мест и печать A4 / 80 мм**

![Касса](docs/images/crm-box-office.png)

**Касса: поиск заказов и оформление возврата**

![Поиск заказов и возвраты в кассе](docs/images/crm-box-office-orders.png)

**QR-сканер контролёра**

![QR-сканер контролёра](docs/images/crm-scanner.png)

**Контроль входа: успешная проверка билета («Проход разрешён»)**

![Сканер: проход разрешён](docs/images/crm-scanner-pass.png)

**Контроль входа: проверка временного окна за 30 минут до начала сеанса**

![Сканер: проход запрещён](docs/images/crm-scanner-deny.png)

**Отчёты по выручке и заполняемости**

![Отчёты](docs/images/crm-reports.png)

**Журнал аудита действий персонала**

![Журнал аудита](docs/images/crm-audit.png)

### Интерактивная документация API (Swagger)

![Документация API Swagger](docs/images/api-swagger.png)

## Как запустить

Потребуются Git и Docker. Для разработки без Docker нужны Node.js 24 или новее и pnpm.

В Docker:

```bash
git clone https://github.com/vleypi/cinema-booking.git
cd cinema-booking
cp docker/.env.example docker/.env
pnpm up
```

В `docker/.env` нужно задать `JWT_ACCESS_SECRET` (случайная строка не короче 32 символов) и `SEED_SUPER_ADMIN_PASSWORD`. Для онлайн-оплаты через тестовый магазин ЮKassa задаются `YOOKASSA_SHOP_ID` и `YOOKASSA_SECRET_KEY`. Миграции применяются при старте сервера. Суперадминистратора с логином `admin` создаёт команда:

```bash
docker compose -f docker/docker-compose.yml exec backend node dist/database/seed.js
```

После запуска сервисы доступны по адресам:
- приложение персонала (CRM): http://localhost:3002
- сайт для зрителей: http://localhost:3001
- серверное API: http://localhost:3000/api
- документация Swagger: http://localhost:3000/api/docs
- локальный почтовый сервер MailHog: http://localhost:8025

Для разработки без Docker для фронтендов нужны запущенные PostgreSQL, Redis и MailHog, настройки лежат в `backend/.env.example`:

```bash
pnpm install
cp backend/.env.example backend/.env
pnpm dev
```

Команда `pnpm check` прогоняет lint, модульные тесты, сборку и проверку типов. Интеграционные и security-тесты API запускаются командой `pnpm test:e2e` (отдельные PostgreSQL и Redis для тестов поднимаются командой `pnpm db:test`). Сквозные браузерные тесты Playwright запускаются командой `pnpm --filter cinema test:playwright`.

## Структура

```text
cinema-booking/
├── backend/               API на NestJS
│   ├── src/modules/       audit, auth, box-office, catalog, cinemas, customers, films,
│   │                      halls, media, orders, payments, refunds, reports, sessions,
│   │                      staff, tickets, time-bands
│   ├── src/common/        валидация, пагинация, безопасность, почта, Redis, время
│   ├── src/database/      миграции TypeORM и начальные данные
│   └── test/              интеграционные и security e2e-тесты
├── frontend/
│   ├── crm/               приложение персонала (касса, сканер, расписание, залы, отчёты, аудит)
│   ├── cinema/            сайт для зрителей (афиша, выбор мест, оплата, кабинет, возвраты)
│   └── shared/            клиент API, общие UI-компоненты, схемы, конфиги
├── docker/                Docker Compose и Dockerfile
├── docs/
│   ├── images/            скриншоты приложений и Swagger
│   └── project/
│       ├── TZ.pdf, ER.pdf, PLAN.pdf
│       ├── reports/       отчёты по контрольным работам (КР3, КР4)
│       ├── testing/       отчёты о тестировании этапов и итоговый отчёт OWASP
│       └── guides/        руководство пользователя для персонала и сценарий защиты
├── .github/workflows/     CI
├── pnpm-workspace.yaml    пакеты монорепозитория и каталог зависимостей
└── turbo.json             задачи Turborepo
```

## Документация проекта

- Техническое задание: [docs/project/TZ.pdf](docs/project/TZ.pdf) ([TZ.md](docs/project/TZ.md))
- ER-диаграмма базы данных: [docs/project/ER.pdf](docs/project/ER.pdf)
- План-график (этапы 1–5): [docs/project/PLAN.pdf](docs/project/PLAN.pdf)
- Отчёты по контрольным работам:
  - КР3 (этапы 3–4): [docs/project/reports/REPORT_KR3.pdf](docs/project/reports/REPORT_KR3.pdf) ([REPORT_KR3.md](docs/project/reports/REPORT_KR3.md))
  - КР4 (этап 5, финал): [docs/project/reports/REPORT_KR4.pdf](docs/project/reports/REPORT_KR4.pdf) ([REPORT_KR4.md](docs/project/reports/REPORT_KR4.md))
- Отчёты о тестировании:
  - Итоговый отчёт и аудит OWASP Top 10: [docs/project/testing/TEST_REPORT_FINAL.pdf](docs/project/testing/TEST_REPORT_FINAL.pdf) ([TEST_REPORT_FINAL.md](docs/project/testing/TEST_REPORT_FINAL.md))
  - Этапы 2, 3, 4: `docs/project/testing/TEST_REPORT_STAGE_2–4.*`
- Руководства и защита:
  - Руководство пользователя для персонала: [docs/project/guides/STAFF_GUIDE.pdf](docs/project/guides/STAFF_GUIDE.pdf) ([STAFF_GUIDE.md](docs/project/guides/STAFF_GUIDE.md))
  - Демонстрационный сценарий защиты: [docs/project/guides/DEMO_SCENARIO.pdf](docs/project/guides/DEMO_SCENARIO.pdf) ([DEMO_SCENARIO.md](docs/project/guides/DEMO_SCENARIO.md))
- Интерактивная документация API (Swagger): `http://localhost:3000/api/docs`
