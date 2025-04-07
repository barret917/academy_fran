import { minioClient } from "../../minio.config";
import { Request, Response } from "express";

interface IRequestQuery {
  name?: string;
  contentType?: string;
}

export const getUploadUrl = async (
  req: Request<{}, {}, {}, IRequestQuery>,
  res: Response
): Promise<Response> => {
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

    // 3. Генерация presigned URL
    const presignedUrl = await new Promise<string>((resolve, reject) => {
      minioClient.presignedPutObject(bucketName, fileName, 60 * 15);
    });

    // 4. Добавляем Content-Type к URL
    const presignedUrlWithType = `${presignedUrl}&Content-Type=${encodeURIComponent(
      req.query.contentType || "application/octet-stream"
    )}`;

    // 5. Форматирование публичного URL
    const publicUrl = `https://frantsuz.ru/s3/static/${fileName}`;

    console.log("Успешно сгенерирован URL:", presignedUrlWithType);

    return res.json({
      presignedUrl: presignedUrlWithType,
      publicUrl: publicUrl,
      bucket: bucketName,
      fileName: fileName,
    });
  } catch (error) {
    console.error("Ошибка генерации URL:", error);
    return res.status(500).json({
      error: "Ошибка генерации ссылки",
      ...(process.env.NODE_ENV === "development" && {
        details: error instanceof Error ? error.message : "Unknown error",
      }),
    });
  }
};
