import axios from "axios";

const BACKEND_LINK = import.meta.env.VITE_API_URL;

interface UploadResponse {
  success: boolean;
  url: string;
  fileName: string;
  size: number;
  contentType: string;
}

export const uploadToMinio = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append("file", file);

  try {
    const response = await axios.post<UploadResponse>(
      `${BACKEND_LINK}/api/upload`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        // Опционально: отслеживание прогресса загрузки
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            console.log(`Прогресс загрузки: ${percentCompleted}%`);
          }
        },
      }
    );

    if (!response.data.success) {
      throw new Error("Ошибка загрузки файла");
    }

    return response.data.url; // Возвращаем публичный URL файла
  } catch (error) {
    console.error("Ошибка загрузки:", {
      fileName: file.name,
      size: file.size,
      error: axios.isAxiosError(error)
        ? error.response?.data || error.message
        : error instanceof Error
        ? error.message
        : "Unknown error",
    });
    throw new Error(`Не удалось загрузить файл: ${file.name}`);
  }
};
