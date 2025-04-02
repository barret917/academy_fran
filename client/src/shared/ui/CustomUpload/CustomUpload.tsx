// CustomUpload.tsx
import React, { useState } from "react";
import axios from "axios";

interface CustomUploadProps {
  onUpload: (url: string) => void;
  defaultUrl?: string;
  initialImage?: string | null;
  label?: string;
}

const BACKEND_LINK = import.meta.env.VITE_API_URL;

const CustomUpload: React.FC<CustomUploadProps> = ({
  onUpload,
  defaultUrl,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string>(defaultUrl || "");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    try {
      setLoading(true);
      const response = await axios.get(
        `${BACKEND_LINK}/api/upload?name=${selectedFile.name}`
      );
      const { url: presignedUrl } = response.data;

      await axios.put(presignedUrl, selectedFile, {
        headers: {
          "Content-Type": selectedFile.type,
        },
      });

      const imageUrl = presignedUrl.split("?")[0];
      onUpload(imageUrl);
      setPreviewUrl("");
      setSelectedFile(null);
    } catch (error) {
      console.error("Ошибка загрузки:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="file"
        onChange={handleFileChange}
        accept=".jpg, .jpeg, .png"
        style={{ display: "none" }}
        id="fileInput"
      />

      <button
        type="button"
        onClick={() => document.getElementById("fileInput")?.click()}
        style={{
          padding: "10px 20px",
          border: "1px solid #1890ff",
          borderRadius: "4px",
          cursor: "pointer",
          backgroundColor: "#fff",
          color: "#1890ff",
        }}
      >
        {loading ? "Загрузка..." : "Выбрать фото"}
      </button>

      {previewUrl && (
        <div style={{ marginTop: "10px" }}>
          <img src={previewUrl} alt="Preview" style={{ maxWidth: "200px" }} />
        </div>
      )}

      {selectedFile && (
        <button
          type="button"
          onClick={handleUpload}
          style={{
            padding: "10px 20px",
            border: "1px solid #1890ff",
            borderRadius: "4px",
            cursor: "pointer",
            backgroundColor: "#fff",
            color: "#1890ff",
            marginTop: "10px",
          }}
        >
          {loading ? "Загрузка...." : "Загрузить фото"}
        </button>
      )}
    </div>
  );
};

export default CustomUpload;
