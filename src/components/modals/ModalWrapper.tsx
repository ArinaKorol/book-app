import { useEffect, type ReactNode } from "react";
import styled from "@emotion/styled";

interface ModalWrapperProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  title: string;
}

export const ModalWrapper = ({
  isOpen,
  onClose,
  children,
  title,
}: ModalWrapperProps) => {
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <Overlay onClick={onClose}>
      <Content>
        <Header>
          <Title>{title}</Title>
        </Header>
        <MainContent>{children}</MainContent>
      </Content>
    </Overlay>
  );
};

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const Content = styled.div`
  background: rgba(0, 0, 0, 0.74);
  border-radius: 16px;
  width: 800px;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.2);
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  background: rgba(0, 0, 0, 0.74);
  border-bottom: 1px solid #e0e0e0;
  flex-shrink: 0; /* Предотвращает сжатие хедера */
`;

const MainContent = styled.div`
  padding: 12px;
  overflow-y: auto;
  flex-grow: 1; /* Занимает все доступное пространство */
  scrollbar-width: thin;
`;

const Title = styled.h1`
  color: #6f73c0;
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
`;
