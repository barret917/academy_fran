import React from "react";
import { Modal, Descriptions, Typography, Image, Carousel } from "antd";
import styled from "styled-components";

const { Text } = Typography;

const StyledDescriptions = styled(Descriptions)`
  .ant-descriptions-item-label {
    font-weight: 500;
    color: #595959;
  }

  .ant-descriptions-item-content {
    color: #262626;
  }
`;
const StyledCarouselWrapper = styled.div`
  margin: 0 auto;

  .slick-slide {
    padding: 0 10px;
  }

  .slick-list {
    margin: 0 -10px;
  }

  .ant-image {
    width: 100%;
  }
  .carousel-image {
    width: 100%;
    height: 300px;
    object-fit: cover;
    border-radius: 18px;
    cursor: pointer;
  }
`;

const BACKEND_LINK = import.meta.env.VITE_API_IMAGE_URL;

const DisciplineDetails = ({ visible, discipline, onClose }: any) => {
  return (
    <Modal
      title="Детали дисциплины"
      open={visible}
      onCancel={onClose}
      footer={null}
      width={600}
    >
      <StyledDescriptions bordered column={1}>
        <Descriptions.Item label="Предмет">{discipline.name}</Descriptions.Item>
        <Descriptions.Item label="Продолжительность">
          {discipline.duration}
        </Descriptions.Item>
        <Descriptions.Item label="Описание">
          {discipline.description}
        </Descriptions.Item>
        <Descriptions.Item label="Преимущества">
          {discipline.benefits.map((text: any, index: any) => (
            <div key={index}>{text}</div>
          ))}
        </Descriptions.Item>
        <Descriptions.Item label="Преподаватели">
          {discipline.teacherIds}
        </Descriptions.Item>
      </StyledDescriptions>
      {discipline.images?.length > 0 && (
        <StyledCarouselWrapper>
          <Text strong style={{ display: "block", marginBottom: 8 }}>
            Галерея:
          </Text>
          <Image.PreviewGroup>
            <Carousel dots autoplay speed={2500}>
              {discipline.images.map((src: string, idx: number) => (
                <div key={idx}>
                  <Image
                    className="carousel-image"
                    src={`https://89.108.70.233:3001${src}`}
                    alt={`discipline-${idx}`}
                    preview={true}
                  />
                </div>
              ))}
            </Carousel>
          </Image.PreviewGroup>
        </StyledCarouselWrapper>
      )}
    </Modal>
  );
};

export default DisciplineDetails;
