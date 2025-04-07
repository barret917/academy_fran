import { Client } from "minio";
import dotenv from "dotenv";

dotenv.config();

const endPoint = process.env.MINIO_ENDPOINT || "https://frantsuz.ru/s3";
const url = new URL(endPoint);
const host = url.hostname; // Будет "frantsuz.ru"
const useSSL = true; // Принудительно HTTPS

export const minioClient = new Client({
  endPoint: host,
  port: 443, // Порт HTTPS
  useSSL: true,
  accessKey: "zJgpZJYK15GZO5WvRwJh",
  secretKey: "gWj6W4KQjDW1fkEAeMOxfiEtzvoLDfmFlqUuXKet",
});
