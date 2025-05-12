"use strict";
/**
 * @swagger
 * components:
 *   schemas:
 *     Skill:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 3
 *         name:
 *           type: string
 *           example: JavaScript
 *     Role:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 3
 *         name:
 *           type: string
 *           example: Back-end Developer
 *     Position:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 20
 *         name:
 *           type: string
 *           example: Project Manager
 *         category:
 *           type: string
 *           example: MANAGEMENT
 *     Sector:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 3
 *         name:
 *           type: string
 *           example: HealthTech
 *
 * /notice/skills:
 *   get:
 *     summary: Отримати список навичок
 *     tags:
 *       - Notice
 *     responses:
 *       200:
 *         description: Успішне отримання навичок
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Skill'
 *
 * /notice/rolesRegister:
 *   get:
 *     summary: Отримати список ролей для реєстрації
 *     tags:
 *       - Notice
 *     responses:
 *       200:
 *         description: Успішне отримання ролей
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Role'
 *
 * /notice/positions:
 *   get:
 *     summary: Отримати список позицій
 *     tags:
 *       - Notice
 *     responses:
 *       200:
 *         description: Успішне отримання позицій
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Position'
 *
 * /notice/sectors:
 *   get:
 *     summary: Отримати список секторів
 *     tags:
 *       - Notice
 *     responses:
 *       200:
 *         description: Успішне отримання секторів
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Sector'
 */
