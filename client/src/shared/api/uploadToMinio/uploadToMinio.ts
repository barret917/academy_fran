import axios from "axios";
const BACKEND_LINK = import.meta.env.VITE_API_URL;

export const uploadToMinio = async (file: File): Promise<string> => {
  try {
    const { data } = await axios.get(
      `${BACKEND_LINK}/api/upload?name=${encodeURIComponent(file.name)}`
    );
    const presignedUrl = data.url;

    await axios.put(presignedUrl, file, {
      headers: {
        "Content-Type": file.type || "application/octet-stream",
      },
    });

    return presignedUrl.split("?")[0];
  } catch (err) {
    console.error("Ошибка загрузки в MinIO:", err);
    throw err;
  }
};
