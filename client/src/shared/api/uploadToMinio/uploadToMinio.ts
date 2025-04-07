import axios from "axios";

const BACKEND_LINK = import.meta.env.VITE_API_URL;

interface PresignedResponse {
  url: string;
  publicUrl?: string;
}
export const uploadToMinio = async (file: File) => {
  try {
    const response = await axios.get(`${BACKEND_LINK}/api/upload`, {
      params: {
        name: file.name,
        contentType: file.type,
      },
    });

    const { uploadUrl } = response.data;

    await axios.put(uploadUrl, file, {
      headers: {
        "Content-Type": file.type,
        "Content-Length": file.size.toString(),
      },
    });

    return response.data.publicUrl;
  } catch (error) {
    console.error("Upload failed:", error);
    throw error;
  }
};
