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
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUploadUrl = void 0;
const minio_config_1 = require("../../minio.config");
const getUploadUrl = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log("Получен запрос на генерацию URL");
        const fileName = `${Date.now()}-${req.query.name}`;
        const presignedUrl = yield minio_config_1.minioClient.presignedPutObject(process.env.MINIO_BUCKET, fileName, 60);
        console.log("Сгенерирован URL:", presignedUrl);
        res.json({ url: presignedUrl });
    }
    catch (error) {
        console.error("Ошибка:", error);
        res.status(500).json({ error: "Ошибка генерации ссылки" });
    }
});
exports.getUploadUrl = getUploadUrl;
