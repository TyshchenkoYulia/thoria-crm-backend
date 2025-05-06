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
const data_1 = require("./data");
const runSeed_1 = __importDefault(require("./runSeed"));
function seedPositions() {
    return __awaiter(this, void 0, void 0, function* () {
        yield prismaClient_1.default.position.deleteMany();
        const positionCategories = {
            DEVELOPMENT: data_1.POSITIONS_DEVELOPMENT,
            MANAGEMENT: data_1.POSITIONS_MANAGEMENT,
            DESIGN: data_1.POSITIONS_DESIGN,
            MARKETING: data_1.POSITIONS_MARKETING,
            OTHERS: data_1.POSITIONS_OTHERS
        };
        for (const [category, positions] of Object.entries(positionCategories)) {
            const positionData = positions.map((name) => ({
                name,
                category: category
            }));
            yield prismaClient_1.default.position.createMany({
                data: positionData,
                skipDuplicates: true // Предотвращает ошибку, если позиции уже есть
            });
        }
    });
}
(0, runSeed_1.default)(seedPositions);
exports.default = seedPositions;
