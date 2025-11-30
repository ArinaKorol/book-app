// components/modals/EditBookModal.tsx
import React, { useState } from "react";
import styled from "@emotion/styled";
import { Modal } from "./Modal";
// import { userStore } from "../stores/userStore";
import { observer } from "mobx-react-lite";
import type { Book } from "../../types";
import { bookStore } from "../stores/bookStore";

// Используем те же стили что и для CreateBookModal, можно вынести в общий файл
const ModalWindow = styled.div`
  position: fixed;
  z-index: 1000;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 120px;
  overflow: auto;
`;

const ModalContent = styled.div`
  background-color: #222022ff;
  border-radius: 20px;
  width: 100%;
  max-width: 900px;
`;

const ModalTitle = styled.h2`
  color: #6f73c0;
  font-size: 2rem;
  font-weight: 600;
  margin: 0;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #333;
`;

const ModalForm = styled.form`
  padding: 20px 200px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormLabel = styled.label`
  font-size: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: #e0e0e0;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
`;

const FooterButtons = styled.footer`
  display: flex;
  flex-direction: row;
  gap: 10px;
  padding: 20px 0;
  justify-content: flex-end;
`;

const Input = styled.input<{ hasError?: boolean }>`
  padding: 12px 16px;
  border: 1px solid ${props => props.hasError ? '#ff6b6b' : '#6f73c0'};
  border-radius: 8px;
  font-size: 14px;
  background-color: #2d2d2d;
  color: #ffffff;
  transition: border-color 0.3s;

  &:focus {
    outline: none;
    border-color: ${props => props.hasError ? '#ff6b6b' : '#8b8fc8'};
    box-shadow: 0 0 0 2px ${props => props.hasError ? 'rgba(255, 107, 107, 0.2)' : 'rgba(111, 115, 192, 0.2)'};
  }
`;

const Textarea = styled.textarea<{ hasError?: boolean }>`
  padding: 12px 16px;
  border: 1px solid ${props => props.hasError ? '#ff6b6b' : '#6f73c0'};
  border-radius: 8px;
  font-size: 14px;
  background-color: #2d2d2d;
  color: #ffffff;
  resize: vertical;
  min-height: 100px;
  transition: border-color 0.3s;

  &:focus {
    outline: none;
    border-color: ${props => props.hasError ? '#ff6b6b' : '#8b8fc8'};
  }
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 28px;
  cursor: pointer;
  line-height: 1;
  color: #666;
  padding: 0;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;

  &:hover {
    color: white;
    background: #6f73c0;
  }
`;

const SubmitButton = styled.button`
  background-color: #6f73c0;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s;

  &:hover:not(:disabled) {
    background-color: #5a5eaa;
  }

  &:disabled {
    background-color: #4a4a4a;
    cursor: not-allowed;
  }
`;

const CancelButton = styled.button`
  background-color: transparent;
  color: #6f73c0;
  border: 1px solid #6f73c0;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;

  &:hover {
    background-color: #6f73c0;
    color: white;
  }
`;

const ErrorMessage = styled.span`
  color: #ff6b6b;
  font-size: 14px;
  margin-top: 4px;
`;

interface EditBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  book: Book;
}

export const EditBookModal: React.FC<EditBookModalProps> = observer(({
  isOpen,
  onClose,
  book,
}) => {
  const currentYear = new Date().getFullYear();
  
  const [formData, setFormData] = useState({
    title: book.title,
    author: book.author,
    description: book.description,
    year: book.year,
    pages: book.pages
  });

  const [errors, setErrors] = useState<Partial<Record<keyof typeof formData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: name === "year" || name === "pages" ? parseInt(value) || 0 : value
    }));

    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof typeof formData, string>> = {};

    if (!formData.title.trim()) {
      newErrors.title = "Название книги обязательно";
    }

    if (!formData.author.trim()) {
      newErrors.author = "Автор обязателен";
    }

    if (!formData.year || formData.year < 1000 || formData.year > currentYear) {
      newErrors.year = `Год публикации должен быть между 1000 и ${currentYear}`;
    }

    if (!formData.pages || formData.pages < 1) {
      newErrors.pages = "Количество страниц должно быть больше 0";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Описание обязательно";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!validateForm()) {
      setIsSubmitting(false);
      return;
    }

    try {
      bookStore.updateBook(book.id, {
        title: formData.title.trim(),
        author: formData.author.trim(),
        description: formData.description.trim(),
        year: formData.year,
        pages: formData.pages
      });

      onClose();
    } catch (error) {
      console.error('Ошибка при обновлении книги:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    // Сбрасываем форму к исходным значениям книги
    setFormData({
      title: book.title,
      author: book.author,
      description: book.description,
      year: book.year,
      pages: book.pages
    });
    setErrors({});
    onClose();
  };

  const isFormValid = 
    formData.title.trim() && 
    formData.author.trim() && 
    formData.description.trim() && 
    formData.year >= 1000 && 
    formData.year <= currentYear && 
    formData.pages > 0;

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalWindow onClick={(e) => e.stopPropagation()}>
        <ModalContent>
          <ModalHeader>
            <ModalTitle>Редактировать книгу</ModalTitle>
            <CloseButton onClick={handleCancel}>×</CloseButton>
          </ModalHeader>

          <ModalForm onSubmit={handleSubmit}>
            <div>
              <FormLabel>
                Название книги *
                <Input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  hasError={!!errors.title}
                  disabled={isSubmitting}
                />
                {errors.title && <ErrorMessage>{errors.title}</ErrorMessage>}
              </FormLabel>
            </div>

            <div>
              <FormLabel>
                Автор *
                <Input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleInputChange}
                  hasError={!!errors.author}
                  disabled={isSubmitting}
                />
                {errors.author && <ErrorMessage>{errors.author}</ErrorMessage>}
              </FormLabel>
            </div>

            <FormRow>
              <div>
                <FormLabel>
                  Год публикации *
                  <Input
                    type="number"
                    name="year"
                    value={formData.year}
                    onChange={handleInputChange}
                    min="1000"
                    max={currentYear}
                    hasError={!!errors.year}
                    disabled={isSubmitting}
                  />
                  {errors.year && <ErrorMessage>{errors.year}</ErrorMessage>}
                </FormLabel>
              </div>

              <div>
                <FormLabel>
                  Количество страниц *
                  <Input
                    type="number"
                    name="pages"
                    value={formData.pages}
                    onChange={handleInputChange}
                    min="1"
                    hasError={!!errors.pages}
                    disabled={isSubmitting}
                  />
                  {errors.pages && <ErrorMessage>{errors.pages}</ErrorMessage>}
                </FormLabel>
              </div>
            </FormRow>

            <div>
              <FormLabel>
                Описание *
                <Textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  hasError={!!errors.description}
                  disabled={isSubmitting}
                />
                {errors.description && <ErrorMessage>{errors.description}</ErrorMessage>}
              </FormLabel>
            </div>

            <FooterButtons>
              <CancelButton 
                type="button" 
                onClick={handleCancel}
                disabled={isSubmitting}
              >
                Отмена
              </CancelButton>
              <SubmitButton 
                type="submit" 
                disabled={!isFormValid || isSubmitting}
              >
                {isSubmitting ? "Сохранение..." : "Сохранить изменения"}
              </SubmitButton>
            </FooterButtons>
          </ModalForm>
        </ModalContent>
      </ModalWindow>
    </Modal>
  );
});