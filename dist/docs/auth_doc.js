"use strict";
/**
 * @swagger
 * components:
 *   schemas:
 *     RegisterDto:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *           example: user@example.com
 *         password:
 *           type: string
 *           minLength: 6
 *           example: secret123
 *
 * /auth/register:
 *   post:
 *     summary: Реєстрація нового користувача
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterDto'
 *     responses:
 *       201:
 *         description: Успішна реєстрація
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Вітаю! Ви успішно зарежструвались.
 *       400:
 *         description: Помилка валідації
 */
/**
 * @swagger
 * components:
 *   schemas:
 *     LoginDto:
 *       type: object
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *         password:
 *           type: string
 *       required:
 *         - email
 *         - password
 *
 * /auth/login:
 *   post:
 *     summary: Логін користувача
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginDto'
 *     responses:
 *       200:
 *         description: Успішний вхід
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *       400:
 *         description: Невірні дані або користувача не знайдено
 */
/**
 * @swagger
 * /auth/verify-email:
 *   get:
 *     summary: Підтвердження електронної пошти
 *     tags:
 *       - Auth
 *     parameters:
 *       - name: token
 *         in: query
 *         required: true
 *         description: Токен верифікації
 *         schema:
 *           type: string
 *     responses:
 *       201:
 *         description: Пошта підтверджена
 *       400:
 *         description: Токен відсутній або некоректний
 */
/**
 * @swagger
 * /auth/check-email:
 *   get:
 *     summary: Перевірка наявності користувача за email
 *     tags:
 *       - Auth
 *     parameters:
 *       - in: query
 *         name: email
 *         schema:
 *           type: string
 *         required: true
 *         example: user@example.com
 *         description: Email користувача, якого потрібно перевірити
 *     responses:
 *       200:
 *         description: Користувач зареєстрований
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 isCreated:
 *                   type: boolean
 *       400:
 *         description: Помилка валідації
 */
