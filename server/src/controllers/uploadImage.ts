import { Request, Response } from "express";
import { minioClient } from "../../minio.config";
import multer from "multer";
import { v4 as uuidv4 } from "uuid";

// Настройка Multer для обработки файлов
const storage = multer.memoryStorage();
export const upload = multer({ storage });

export const uploadFile = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Файл не был загружен" });
    }

    const file = req.file;
    const fileName = `uploads/${uuidv4()}-${file.originalname}`;
    const bucketName = "static";

    // Загрузка файла напрямую в MinIO
    await minioClient.putObject(bucketName, fileName, file.buffer, file.size, {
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
  } catch (error) {
    console.error("Ошибка загрузки файла:", error);
    return res.status(500).json({
      error: "Ошибка при загрузке файла",
      ...(process.env.NODE_ENV === "development" && {
        details: error instanceof Error ? error.message : "Unknown error",
      }),
    });
  }
};
