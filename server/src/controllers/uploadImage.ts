import { minioClient } from "../../minio.config";
import { Request, Response } from "express";

export const getUploadUrl = async (
  req: Request & { query: { name?: string } },
  res: Response
) => {
  try {
    console.log("Получен запрос на генерацию URL");
    const fileName = `${Date.now()}-${req.query.name}`;
    const presignedUrl = await minioClient.presignedPutObject(
      process.env.MINIO_BUCKET!,
      fileName,
      60
    );
    console.log("Сгенерирован URL:", presignedUrl);
    res.json({ url: presignedUrl });
  } catch (error) {
    console.error("Ошибка:", error);
    res.status(500).json({ error: "Ошибка генерации ссылки" });
  }
};
