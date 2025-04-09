// CustomUpload.tsx
import React, { useState } from "react";
import { Upload, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import type { UploadFile } from "antd";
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
  initialImage,
  label,
}) => {
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (file: File) => {
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("photo", file);

      const response = await axios.post(
        `${BACKEND_LINK}/api/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.data.url) {
        onUpload(response.data.url);
        message.success("Фотография успешно загружена");
      }
    } catch (error) {
      console.error("Ошибка загрузки:", error);
      message.error("Ошибка при загрузке фотографии");
    } finally {
      setLoading(false);
    }
  };

  const beforeUpload = (file: File) => {
    const isImage = file.type.startsWith("image/");
    if (!isImage) {
      message.error("Можно загружать только изображения!");
      return Upload.LIST_IGNORE;
    }

    const isLt5M = file.size / 1024 / 1024 < 5;
    if (!isLt5M) {
      message.error("Изображение должно быть меньше 5MB!");
      return Upload.LIST_IGNORE;
    }

    return false;
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      {label && <div style={{ marginBottom: 8 }}>{label}</div>}
      <Upload
        name="photo"
        listType="picture-card"
        fileList={fileList}
        beforeUpload={beforeUpload}
        onChange={({ fileList: newFileList }) => {
          setFileList(newFileList);
          if (newFileList.length > 0 && newFileList[0].originFileObj) {
            handleUpload(newFileList[0].originFileObj);
          }
        }}
        maxCount={1}
      >
        {fileList.length === 0 && (
          <div>
            <UploadOutlined />
            <div style={{ marginTop: 8 }}>Загрузить</div>
          </div>
        )}
      </Upload>
    </div>
  );
};

export default CustomUpload;
