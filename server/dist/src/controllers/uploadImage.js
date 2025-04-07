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
        console.log("Получен запрос на генерацию URL для файла:", req.query.name);
        // 1. Валидация параметров
        if (!req.query.name) {
            return res.status(400).json({ error: "Не указано имя файла" });
        }
        // 2. Генерация уникального имени файла
        const fileName = `uploads/${Date.now()}-${req.query.name.replace(/\s+/g, "-")}`;
        const bucketName = "static";
        // 3. Генерация presigned URL с дополнительными параметрами
        const presignedUrl = yield minio_config_1.minioClient.presignedPutObject(bucketName, fileName, 60 * 15);
        // 4. Форматирование URL
        const publicUrl = `https://frantsuz.ru/s3/static/${fileName}`;
        console.log("Успешно сгенерирован URL:", presignedUrl);
        res.json({
            presignedUrl: presignedUrl,
            publicUrl: publicUrl,
            bucket: bucketName,
            fileName: fileName,
        });
    }
    catch (error) {
        console.error("Ошибка генерации URL:", error);
        res.status(500).json(Object.assign({ error: "Ошибка генерации ссылки" }, (process.env.NODE_ENV === "development" && { details: error.message })));
    }
});
exports.getUploadUrl = getUploadUrl;
