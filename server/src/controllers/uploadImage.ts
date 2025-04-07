import { Request, Response } from "express";
import { minioClient } from "../../minio.config";

interface IRequestQuery {
  name?: string;
  contentType?: string;
}

export const getUploadUrl = async (
  req: Request<{}, {}, {}, IRequestQuery>,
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

    // 3. Генерация presigned URL (правильный способ)
    const presignedUrl = await minioClient.presignedPutObject(
      bucketName,
      fileName,
      60 * 15 // 15 минут
    );

    // 4. Добавляем Content-Type к URL
    const contentType = req.query.contentType || "application/octet-stream";
    const presignedUrlWithType = `${presignedUrl}${
      presignedUrl.includes("?") ? "&" : "?"
    }Content-Type=${encodeURIComponent(contentType)}`;

    // 5. Форматирование публичного URL
    const publicUrl = `https://frantsuz.ru/s3/static/${fileName}`;

    console.log("Успешно сгенерирован URL:", presignedUrlWithType);

    return res.json({
      presignedUrl: presignedUrlWithType,
      publicUrl: publicUrl,
      bucket: bucketName,
      fileName: fileName,
      contentType: contentType,
    });
  } catch (error) {
    console.error("Полная ошибка генерации URL:", {
      error: error instanceof Error ? error.message : "Unknown error",
      stack: error instanceof Error ? error.stack : undefined,
      timestamp: new Date().toISOString(),
    });

    return res.status(500).json({
      error: "Ошибка генерации ссылки",
      ...(process.env.NODE_ENV === "development" && {
        details: error instanceof Error ? error.message : "Unknown error",
      }),
    });
  }
};
