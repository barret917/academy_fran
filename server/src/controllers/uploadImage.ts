import { minioClient } from "../../minio.config";
import { Request, Response } from "express";

export const getUploadUrl = async (
  req: Request & { query: { name?: string; contentType?: string } },
  res: Response
) => {
  try {
    console.log("Получен запрос на генерацию URL для файла:", req.query.name);

    // 1. Валидация параметров
    if (!req.query.name) {
      return res.status(400).json({ error: "Не указано имя файла" });
    }

    // 2. Генерация уникального имени файла
    const fileName = `uploads/${Date.now()}-${req.query.name.replace(
      /\s+/g,
      "-"
    )}`;
    const bucketName = "static";

    // 3. Генерация presigned URL с дополнительными параметрами
    const presignedUrl = await minioClient.presignedPutObject(
      bucketName,
      fileName,
      60 * 15
    );

    // 4. Форматирование URL
    const publicUrl = `https://frantsuz.ru/s3/static/${fileName}`;

    console.log("Успешно сгенерирован URL:", presignedUrl);

    res.json({
      presignedUrl: presignedUrl,
      publicUrl: publicUrl,
      bucket: bucketName,
      fileName: fileName,
    });
  } catch (error: any) {
    console.error("Ошибка генерации URL:", error);
    res.status(500).json({
      error: "Ошибка генерации ссылки",
      ...(process.env.NODE_ENV === "development" && { details: error.message }),
    });
  }
};
