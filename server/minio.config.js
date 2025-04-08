import * as Minio from "minio";
import * as fs from "fs";
import * as https from "https";
import * as path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

// Получаем __dirname в ES-модулях
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const minioClient = new Minio.Client({
  endPoint: "frantsuz.ru",
  port: 443,
  useSSL: true,
  accessKey: "zJgpZJYK15GZO5WvRwJh",
  secretKey: "zuf+gWj6W4KQjDW1fkEAeMOxfiEtzvoLDfmFlqUuXKet",
  transportAgent: new https.Agent({
    timeout: 10000,
    ca: fs.readFileSync("../nginx/tls/certificate_ca.crt"),
    cert: fs.readFileSync("../nginx/tls/certificate.crt"),
    key: fs.readFileSync("../nginx/tls/certificate.key"),
    keepAlive: false,
  }),
});
