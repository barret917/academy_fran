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
exports.uploadFile = exports.upload = void 0;
const minio_config_1 = require("../../minio.config");
const multer_1 = __importDefault(require("multer"));
const uuid_1 = require("uuid");
// Настройка Multer для обработки файлов
const storage = multer_1.default.memoryStorage();
exports.upload = (0, multer_1.default)({ storage });
const uploadFile = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "Файл не был загружен" });
        }
        const file = req.file;
        const fileName = `uploads/${(0, uuid_1.v4)()}-${file.originalname}`;
        const bucketName = "static";
        // Загрузка файла напрямую в MinIO
        yield minio_config_1.minioClient.putObject(bucketName, fileName, file.buffer, file.size, {
            "Content-Type": file.mimetype,
            "x-amz-acl": "public-read",
        });
        const publicUrl = `https://frantsuz.ru/s3/static/${fileName}`;
        return res.json({
            success: true,
            url: publicUrl,
            fileName: fileName,
            size: file.size,
            contentType: file.mimetype,
        });
    }
    catch (error) {
        console.error("Ошибка загрузки файла:", error);
        return res.status(500).json(Object.assign({ error: "Ошибка при загрузке файла" }, (process.env.NODE_ENV === "development" && {
            details: error instanceof Error ? error.message : "Unknown error",
        })));
    }
});
exports.uploadFile = uploadFile;
