"use strict";
/**
 * @swagger
 * /auth/request-password-reset:
 *   post:
 *     summary: Запит на відновлення паролю
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: user@example.com
 *             required:
 *               - email
 *     responses:
 *       200:
 *         description: Лист для відновлення паролю надіслано
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Лист для відновлення паролю відправлено на пошту.
 *       400:
 *         description: Помилка валідації або користувача не існує
 *       500:
 *         description: Внутрішня помилка сервера
 */
/**
 * @swagger
 * /auth/reset-password:
 *   post:
 *     summary: Скидання паролю користувача
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               token:
 *                 type: string
 *                 example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *               password:
 *                 type: string
 *                 example: newStrongPassword123
 *             required:
 *               - token
 *               - password
 *     responses:
 *       200:
 *         description: Пароль успішно змінено
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Пароль успішно змінено.
 *       400:
 *         description: Невалідний токен або користувача не існує
 *       500:
 *         description: Внутрішня помилка сервера
 */
