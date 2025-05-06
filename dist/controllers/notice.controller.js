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
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoticeController = void 0;
const notice_service_1 = require("../services/notice.service");
class NoticeController {
}
exports.NoticeController = NoticeController;
_a = NoticeController;
NoticeController.skills = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const skillsResult = yield notice_service_1.NoticeService.skills();
        res.json(skillsResult);
    }
    catch (error) {
        next(error);
    }
});
NoticeController.rolesRegister = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const rolesRegisterResult = yield notice_service_1.NoticeService.rolesRegister();
        res.json(rolesRegisterResult);
    }
    catch (error) {
        next(error);
    }
});
NoticeController.position = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const positionrResult = yield notice_service_1.NoticeService.position();
        res.json(positionrResult);
    }
    catch (error) {
        next(error);
    }
});
NoticeController.sector = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const sectorResult = yield notice_service_1.NoticeService.sector();
        res.json(sectorResult);
    }
    catch (error) {
        next(error);
    }
});
//skills Получаем массив объектов
// {
//         "id": 3,
//         "name": "JavaScript"
//     },
// rolesRegister Получаем массив объектов
// {
//         "id": 3,
//         "name": "Back-end Developer"
//     },
// position Получаем массив объектов
//  {
//         "id": 20,
//         "name": "Project Manager",
//         "category": "MANAGEMENT"
//     },
// sector Получаем массив объектов
// {
//         "id": 3,
//         "name": "HealthTech"
//     },
