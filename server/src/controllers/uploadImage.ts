import { Request, Response } from "express";
import { minioClient } from "../../minio.config";
import multer from "multer";
import { v4 as uuidv4 } from "uuid";
import path from "path";

const storage = multer.memoryStorage();
export const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
});

export const uploadFile = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Файл не был загружен" });
    }

    const file = req.file;
    const bucketName = "static";
    const fileExt = path.extname(file.originalname);
    const fileName = `${uuidv4()}${fileExt}`; // Без папки uploads

    // Проверка и создание бакета
    try {
      const exists = await minioClient.bucketExists(bucketName);
      if (!exists) {
        await minioClient.makeBucket(bucketName);
      }
    } catch (error) {
      console.error("Bucket error:", error);
      throw new Error("Ошибка доступа к хранилищу");
    }

    // Загрузка файла
    await minioClient.putObject(bucketName, fileName, file.buffer, file.size, {
      "Content-Type": file.mimetype,
      "x-amz-acl": "public-read",
    });

    // Правильный URL с /s3/static/
    const publicUrl = `https://frantsuz.ru/s3/${bucketName}/${fileName}`;

    return res.json({
      success: true,
      url: publicUrl,
      fileName,
      size: file.size,
      bucket: bucketName,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return res.status(500).json({
      error: "Ошибка загрузки файла",
      ...(process.env.NODE_ENV === "development" && {
        details: error instanceof Error ? error.message : "Unknown error",
      }),
    });
  }
};
