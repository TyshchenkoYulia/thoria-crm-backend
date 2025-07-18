<h1 align="center">CRM System – Backend</h1>
<p>Це серверна частина CRM-системи, створена для ефективного керування проєктами, учасниками та ролями в команді, створена на Node.js з використанням Express, Prisma ORM, PostgreSQL та Redis.
<p>Система дозволяє:
<ul>- створювати та редагувати проєкти,</ul>
<ul>- додавати учасників до проєктів,</ul>
<ul>- призначати ролі та слідкувати за статусом виконання,</ul>
<ul>- керувати профілями користувачів,</ul>
<ul>- зберігати інформацію про зацікавлені сторони (stakeholders),</ul>
<ul>- переглядати документацію API через Swagger.</ul></p>

Розроблено з урахуванням принципів масштабованості, безпеки та зручності інтеграції з фронтендом.</p>

<br>
<p align="center">
  <img src="./src/assets/logo.jpg"  alt="logo image" />
</p>
<pre>
<img src="https://img.icons8.com/?size=15&id=600MeI55fCza&format=png&color=000000"/> Tech Stack
- Node.js & Express – основа сервера (обробка HTTP-запитів, middleware)
- TypeScript – типізація, підвищення надійності коду
- Prisma – ORM для PostgreSQL (модель БД, міграції, сидування)
- PostgreSQL – основна реляційна  база даних
- Redis (ioredis) – кешування, тимчасове зберігання токенів або сесій
- Joi – валідація вхідних даних на рівні запитів
- Multer – обробка multipart/form-data, завантаження файлів
- Nodemailer – відправлення листів (верифікація, відновлення паролю)
- Swagger – (swagger-jsdoc + swagger-ui-express) – автогенерація документації з кодових описів
- JWT (jsonwebtoken) – авторизація користувачів через токени
- Cookie-parser & Express-session – зберігання сесій, робота з cookies
- Helmet – захист HTTP-заголовків, базова безпека API
- CORS – контроль доступу до API з різних доменів
- Express-rate-limit – захист від brute-force, обмеження кількості запитів
- Morgan – логування запитів у консоль під час девелопменту
- Http-errors – зручне створення HTTP помилок
- Dotenv – зберігання конфігурацій в .env файлі
- ESLint + Prettier – автоматичне форматування, стандартизація стилю коду
- Jest + Supertest – юніт-тести та інтеграційне тестування API
- Nodemon – авто-перезапуск сервера при зміні коду
- ts-node – запуск TypeScript напряму без попередньої компіляції
</pre>

<pre>
<img src="https://img.icons8.com/?size=15&id=WWogVNJDSfZ5&format=png&color=000000"/>  Структура проєкту
├── prisma/
│   ├── migrations/
│   ├── schema/
├── src/
│   ├── assets/
│   ├── config/
│   ├── controllers/
│   ├── docs/
│   ├── middlewares/
│   ├── prismaSeed/
│   ├── routes/
│   ├── services/
│   ├── templates/
│   ├── types/
│   ├── utils/
│   ├── validations/
│   └── index.ts
├── .dockerignore
├── .env
├── .env.example
├── .eslintignore
├── .eslintrc
├── .gitignore
├── .pr_agent.toml
├── .prettierignore
├── .prettierrc
├── docker-compose.yml
├── Dockerfile
├── jest.config.ts
├── jest.setup.ts
├── package-lock.json
├── package.json
├── README.md
└── tsconfig.json
</pre>

<pre>
<img src="https://img.icons8.com/?size=15&id=9110&format=png&color=8A4E23"/> Налаштування середовища
Створіть .env файл у корені проєкту і додайте змінні відповідно до файлу .env.example
</pre>

<pre>
<img src="https://img.icons8.com/?size=15&id=aQMzy76zOGxC&format=png&color=000000"/> Запуск проєкту
# Встановлення залежностей
npm install

# Міграції бази даних
npm run prisma:migrate

# Запуск у режимі розробки
npm run dev
</pre>

<pre>
<img src="https://img.icons8.com/?size=15&id=63694&format=png&color=000000"/> API роутинг
<img src="https://img.icons8.com/?size=10&id=o3ZbU7drOJYr&format=png&color=000000"/> Auth
- POST /auth/check-email – перевірка чи існує email
- POST /auth/register – реєстрація користувача
- POST /auth/login – логін
- GET /auth/verify-email?token=... – верифікація email

<img src="https://img.icons8.com/?size=10&id=ebTtCm6SnaAu&format=png&color=000000"/> Notices
- GET /notices/skills - отримання список навичок (skills)
- GET /notices/rolesRegister - отримання список ролей для реєстрації
- GET /notices/positions - отримання список посад (positions)
- GET /notices/sectors - отримання список секторів (sectors)

<img src="https://img.icons8.com/?size=15&id=23265&format=png&color=000000"/> Users
- GET /users – список всіх користувачів
- GET /users/:id – отримати користувача по ID
- GET /users/current – отримати поточного авторизованого користувача
- POST /request-password-reset – запит на скид паролю
- POST /reset-password – скидання паролю
- POST /delete-by-email – видалення користувача за email
- PUT /users/:id – оновлення профілю користувача

<img src="https://img.icons8.com/?size=10&id=WWogVNJDSfZ5&format=png&color=000000"/> Projects
- GET /projects – отримати всі проєкти (фільтрація, пагінація)
- GET /projects/:id – отримати один проєкт
- POST /projects – створити новий проєкт
- PUT /projects/:id – оновити проєкт
- DELETE /projects/:id – видалити проєкт

<img src="https://img.icons8.com/?size=15&id=fRvfZzjEUsa2&format=png&color=000000"/> Project Participants
- POST /projects/:projectId/user-project – додати користувача до проєкту
- GET /projects/:projectId/user-project – отримати користувачів проєкту
- GET /projects/:projectId/user-project/:user_id – отримати конкретного учасника
- DELETE /projects/:projectId/user-project/:user_id – видалити користувача з проєкту

<img src="https://img.icons8.com/?size=15&id=kktvCbkDLbNb&format=png&color=000000"/> Project Links
- GET /projects/:id/links – отримати всі посилання проєкту
- POST /projects/:id/links – створити посилання
- PUT /projects/:id/links/:linkId – оновити посилання
- POST /projects/:id/links/:linkId/copy – скопіювати посилання
- GET /projects/:id/links/:linkId/url – отримати URL посилання
- DELETE /projects/:id/links/:linkId – видалити посилання

<img src="https://img.icons8.com/?size=15&id=mNyLBK0KFQwi&format=png&color=000000"/> Stakeholders
- POST /projects/:projectId/stakeholders – створити стейкхолдера
- GET /projects/:projectId/stakeholders – отримати список стейкхолдерів
- GET /projects/:projectId/stakeholders/:stakeholderId – отримати конкретного стейкхолдера
- DELETE /projects/:projectId/stakeholders/:stakeholderId – видалити стейкхолдера

<img src="https://img.icons8.com/?size=15&id=ZTA7NnbycVyB&format=png&color=000000"/> Positions (у межах проєкту)
- GET /projects/:projectId/positions – всі позиції проєкту
- GET /projects/:projectId/positions/:positionId – одна позиція
- POST /projects/:projectId/positions – створити позицію
- PATCH /projects/:projectId/positions/:positionId – оновити позицію
- DELETE /projects/:projectId/positions/:positionId – видалити одну позицію
- DELETE /projects/:projectId/positions – видалити всі позиції проєкту
</pre>

<pre>
<img src="https://img.icons8.com/?size=15&id=1r57zETv07Tp&format=png&color=000000"/> Контакти

</pre>
