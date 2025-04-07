import { Client } from "minio";
import dotenv from "dotenv";

dotenv.config();

const endPoint = process.env.MINIO_ENDPOINT || "http://89.108.70.233:9000";
const url = new URL(endPoint);
const host = url.hostname;
const useSSL = url.protocol === "https:";

export const minioClient = new Client({
  endPoint: host,
  port: 9000,
  useSSL: useSSL,
  accessKey: "minioadmin",
  secretKey: "minioadmin",
});
