"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prismaClient_1 = __importDefault(require("../config/prismaClient"));
const runSeed_1 = __importDefault(require("./runSeed"));
const bcrypt_1 = __importDefault(require("bcrypt"));
function seedUsers() {
    return __awaiter(this, void 0, void 0, function* () {
        // Очищаємо користувачів
        yield prismaClient_1.default.user.deleteMany();
        // Створюємо часову зону, якщо її немає
        const timeZone = yield prismaClient_1.default.timeZone.upsert({
            where: { timeZone: 'UTC' },
            update: {},
            create: { timeZone: 'UTC' }
        });
        // Отримуємо 3 скіли і 2 ролі
        const skills = yield prismaClient_1.default.skill.findMany({ take: 3 });
        const roles = yield prismaClient_1.default.roleRegister.findMany({ take: 2 });
        // Базові користувачі
        const baseUserData = [
            {
                email: 'john@example.com',
                firstName: 'John',
                lastName: 'Doe',
                phone: '+123456789',
                slack: '@john',
                telegram: '@john_telegram',
                linkedin: 'https://linkedin.com/in/johndoe',
                scheduleStart: '09:00',
                scheduleEnd: '17:00',
                userPhoto: '',
                userStartDate: new Date('2024-01-01')
            },
            {
                email: 'jane@example.com',
                firstName: 'Jane',
                lastName: 'Smith',
                phone: '+987654321',
                slack: '@jane',
                telegram: '@jane_telegram',
                linkedin: 'https://linkedin.com/in/janesmith',
                scheduleStart: '10:00',
                scheduleEnd: '18:00',
                userPhoto: '',
                userStartDate: new Date('2024-02-01')
            },
            {
                email: 'alex@example.com',
                firstName: 'Alex',
                lastName: 'Johnson',
                phone: '+1122334455',
                slack: '@alex',
                telegram: '@alex_telegram',
                linkedin: 'https://linkedin.com/in/alexjohnson',
                scheduleStart: '08:00',
                scheduleEnd: '16:00',
                userPhoto: '',
                userStartDate: new Date('2024-03-01')
            },
            {
                email: 'maria@example.com',
                firstName: 'Maria',
                lastName: 'Garcia',
                phone: '+9988776655',
                slack: '@maria',
                telegram: '@maria_telegram',
                linkedin: 'https://linkedin.com/in/mariagarcia',
                scheduleStart: '11:00',
                scheduleEnd: '19:00',
                userPhoto: '',
                userStartDate: new Date('2024-04-01')
            },
            {
                email: 'david@example.com',
                firstName: 'David',
                lastName: 'Brown',
                phone: '+4455667788',
                slack: '@david',
                telegram: '@david_telegram',
                linkedin: 'https://linkedin.com/in/davidbrown',
                scheduleStart: '07:00',
                scheduleEnd: '15:00',
                userPhoto: '',
                userStartDate: new Date('2024-05-01')
            }
        ];
        // Створюємо користувачів
        for (const userData of baseUserData) {
            const hashedPassword = yield bcrypt_1.default.hash('password123', 10);
            const user = yield prismaClient_1.default.user.create({
                data: Object.assign(Object.assign({}, userData), { password: hashedPassword, target: 'TRAINEE', isVerified: true, timeZone: {
                        connect: { id: timeZone.id }
                    }, skills: {
                        create: skills.map((skill) => ({
                            skill: { connect: { id: skill.id } }
                        }))
                    }, roles: {
                        create: roles.map((role) => ({
                            role: { connect: { id: role.id } }
                        }))
                    } })
            });
            console.log(`Created user: ${user.email}`);
        }
    });
}
(0, runSeed_1.default)(seedUsers);
exports.default = seedUsers;
