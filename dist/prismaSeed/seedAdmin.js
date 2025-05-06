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
function seedAdmin() {
    return __awaiter(this, void 0, void 0, function* () {
        yield prismaClient_1.default.user.upsert({
            where: { email: 'darinataranenko@gmail.com' },
            update: {},
            create: {
                email: 'darinataranenko@gmail.com',
                target: 'MENTOR',
                firstName: 'Даріна',
                lastName: 'Тараненко',
                phone: '+380960989058',
                isAdmin: true,
                scheduleStart: '09.00',
                scheduleEnd: '18.00',
                password: 'Qwer*1234',
                linkedin: 'https://www.linkedin.com/in/darina-taranenko-48b899146/',
                slack: 'https://unkdworkspace.slack.com/team/U071E5XPX55',
                telegram: 'https://t.me/tarodera'
            }
        });
    });
}
(0, runSeed_1.default)(seedAdmin);
exports.default = seedAdmin;
