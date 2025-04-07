"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.minioClient = void 0;
const minio_1 = require("minio");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const endPoint = process.env.MINIO_ENDPOINT || "https://frantsuz.ru/s3";
const url = new URL(endPoint);
const host = url.hostname; // Будет "frantsuz.ru"
const useSSL = true; // Принудительно HTTPS
exports.minioClient = new minio_1.Client({
    endPoint: host,
    port: 443, // Порт HTTPS
    useSSL: true,
    accessKey: "zJgpZJYK15GZO5WvRwJh",
    secretKey: "gWj6W4KQjDW1fkEAeMOxfiEtzvoLDfmFlqUuXKet",
});
