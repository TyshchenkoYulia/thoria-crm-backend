<h1 align="center">CRM System – Backend</h1>
Це бекендова частина CRM-системи, створена на Node.js з використанням Express, Prisma ORM, PostgreSQL та Redis.

<br>
<p align="center">
  <img src="./src/assets/logo.jpg"  alt="logo image" />
</p>
<pre>
<img src="https://img.icons8.com/?size=15&id=600MeI55fCza&format=png&color=000000"/> Tech Stack
- Node.js & Express – основа сервера
- TypeScript – типізація
- Prisma – ORM для PostgreSQL
- PostgreSQL – основна база даних
- Redis (через `ioredis`) – кешування, сесії або тимчасові токени
- Joi – валідація запитів
- Multer – завантаження файлів
- Nodemailer – email-повідомлення
- Swagger – автогенерація документації
- JWT (Authentication) – автогенерація користувача
- ESLint + Prettier – лінтинг та форматування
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
├── .env
├── .env.example
├── .eslintignore
├── .eslintrc
├── .gitignore
├── .pr_agent.toml
├── .prettierignore
├── .prettierrc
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
- POST /auth/register – реєстрація
- POST /auth/login – логін
- GET /auth/verify-email – верифікація email

<img src="https://img.icons8.com/?size=10&id=ebTtCm6SnaAu&format=png&color=000000"/> Notices
- GET /notices/skills - отримання список навичок (skills)
- GET /notices/rolesRegister - отримання список ролей для реєстрації
- GET /notices/positions - отримання список посад (positions)
- GET /notices/sectors - отримання список секторів (sectors)

<img src="https://img.icons8.com/?size=10&id=23265&format=png&color=000000"/> Users
- POST /request-password-reset – запит на скид паролю
- POST /reset-password – скид паролю
- POST /delete-by-email – видалення користувача

<img src="https://img.icons8.com/?size=10&id=WWogVNJDSfZ5&format=png&color=000000"/> Projects
- GET /projects – всі проєкти (з фільтрами, пагінацією)
- DELETE /projects/:id – видалити проєкт
</pre>

<pre>
<img src="https://img.icons8.com/?size=15&id=1r57zETv07Tp&format=png&color=000000"/> Контакти

</pre>
