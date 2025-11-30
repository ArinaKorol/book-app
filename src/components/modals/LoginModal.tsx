// components/modals/LoginModal.tsx
import React, { useState } from "react";
import { Modal } from "./Modal";
import { userStore } from "../stores/userStore";
import { observer } from "mobx-react-lite";
import styled from "@emotion/styled";

interface LoginFormData {
  email: string;
  password: string;
}

interface LoginFormErrors {
  email?: string;
  password?: string;
  submit?: string;
}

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
  max-width: 500px;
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
  padding: 20px 40px;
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

const FooterButtons = styled.footer`
  display: flex;
  flex-direction: row;
  gap: 10px;
  padding: 20px 0;
  justify-content: flex-end;
`;

const Input = styled.input<{ hasError?: boolean }>`
  padding: 12px 16px;
  border: 1px solid ${(props) => (props.hasError ? "#ff6b6b" : "#6f73c0")};
  border-radius: 8px;
  font-size: 14px;
  background-color: #2d2d2d;
  color: #ffffff;
  transition: border-color 0.3s;

  &:focus {
    outline: none;
    border-color: ${(props) => (props.hasError ? "#ff6b6b" : "#8b8fc8")};
    box-shadow: 0 0 0 2px
      ${(props) =>
        props.hasError
          ? "rgba(255, 107, 107, 0.2)"
          : "rgba(111, 115, 192, 0.2)"};
  }

  &::placeholder {
    color: #888;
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
  transition: all 0.3s;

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
    opacity: 0.6;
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
  transition: all 0.3s;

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

const RegisterLink = styled.div`
  text-align: center;
  color: #e0e0e0;
  margin-top: 10px;

  a {
    color: #6f73c0;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const ForgotPasswordLink = styled.div`
  text-align: center;
  color: #6f73c0;
  margin-top: 5px;

  a {
    color: #6f73c0;
    text-decoration: none;
    font-size: 14px;

    &:hover {
      text-decoration: underline;
    }
  }
`;

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToRegister?: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = observer(
  ({ isOpen, onClose, onSwitchToRegister }) => {
    const [formData, setFormData] = useState<LoginFormData>({
      email: "",
      password: "",
    });

    const [errors, setErrors] = useState<LoginFormErrors>({});

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;

      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));

      if (errors[name as keyof LoginFormErrors]) {
        setErrors((prev) => ({
          ...prev,
          [name]: undefined,
        }));
      }
    };

    const validateForm = (): boolean => {
      const newErrors: LoginFormErrors = {};

      if (!formData.email.trim()) {
        newErrors.email = "Email обязателен";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = "Введите корректный email";
      }

      if (!formData.password) {
        newErrors.password = "Пароль обязателен";
      }

      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();

      if (validateForm()) {
        try {
          await userStore.login(formData.email, formData.password);
          onClose();
          resetForm();
        } catch (error) {
          console.error("Ошибка входа:", error);
          // Показать ошибку пользователю
        }
      }
    };

    const resetForm = () => {
      setFormData({
        email: "",
        password: "",
      });
      setErrors({});
    };

    const handleCancel = () => {
      resetForm();
      onClose();
    };

    const handleSwitchToRegister = () => {
      resetForm();
      onClose();
      onSwitchToRegister?.();
    };

    const handleForgotPassword = () => {
      console.log("Восстановление пароля для:", formData.email);
    };

    const isFormFilled = formData.email.trim() && formData.password;

    return (
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalWindow
          className="modal-overlay"
          onClick={(e) => e.stopPropagation()}
        >
          <ModalContent className="modal-content">
            <ModalHeader>
              <ModalTitle>Вход в аккаунт</ModalTitle>
              <CloseButton onClick={handleCancel}>×</CloseButton>
            </ModalHeader>
            <ModalForm onSubmit={handleSubmit}>
              <div>
                <FormLabel>
                  Email *
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="example@mail.com"
                    hasError={!!errors.email}
                  />
                  {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
                </FormLabel>
              </div>

              <div>
                <FormLabel>
                  Пароль *
                  <Input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Введите ваш пароль"
                    hasError={!!errors.password}
                  />
                  {errors.password && (
                    <ErrorMessage>{errors.password}</ErrorMessage>
                  )}
                </FormLabel>
              </div>

              {errors.submit && <ErrorMessage>{errors.submit}</ErrorMessage>}

              <ForgotPasswordLink>
                <a href="#" onClick={handleForgotPassword}>
                  Забыли пароль?
                </a>
              </ForgotPasswordLink>

              <FooterButtons>
                <CancelButton type="button" onClick={handleCancel}>
                  Отмена
                </CancelButton>
                <SubmitButton type="submit" disabled={!isFormFilled}>
                  Войти
                </SubmitButton>
              </FooterButtons>

              <RegisterLink>
                Нет аккаунта?{" "}
                <a href="#" onClick={handleSwitchToRegister}>
                  Зарегистрироваться
                </a>
              </RegisterLink>
            </ModalForm>
          </ModalContent>
        </ModalWindow>
      </Modal>
    );
  }
);
