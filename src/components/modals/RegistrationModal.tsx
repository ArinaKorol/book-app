// components/modals/RegistrationModal.tsx
import React, { useState, useContext } from "react";
import { Modal } from "./Modal";
import { userStore } from "../stores/userStore";
import { observer } from "mobx-react-lite";
import styled from "@emotion/styled";
import { ModalContext } from "../../context/ModalContext"; // Добавьте этот импорт

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  username: string;
  password: string;
  confirmPassword: string;
  newsletter: boolean;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  username?: string;
  password?: string;
  confirmPassword?: string;
}

export const ModalWindow = styled.div`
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

export const FormLabelCheckbox = styled.label`
  font-size: 16px;
  display: flex;
  gap: 10px;
  align-items: center;
  color: #e0e0e0;
  cursor: pointer;
`;

export const ModalContent = styled.div`
  background-color: #222022ff;
  border-radius: 20px;
  width: 100%;
  max-width: 900px;
`;

export const ModalTitle = styled.h2`
  color: #6f73c0;
  font-size: 2rem;
  font-weight: 600;
  margin: 0;
`;

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #333;
`;

export const ModalForm = styled.form`
  padding: 20px 200px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const FormLabel = styled.label`
  font-size: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: #e0e0e0;
`;

export const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
`;

export const FooterButtons = styled.footer`
  display: flex;
  flex-direction: row;
  gap: 10px;
  padding: 20px 0;
  justify-content: flex-end;
`;

export const Input = styled.input<{ hasError?: boolean }>`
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

export const CheckboxInput = styled.input`
  width: 18px;
  height: 18px;
  cursor: pointer;
`;

export const CloseButton = styled.button`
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

export const SubmitButton = styled.button`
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

export const CancelButton = styled.button`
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

export const ErrorMessage = styled.span`
  color: #ff6b6b;
  font-size: 14px;
  margin-top: 4px;
`;

export const LoginLink = styled.div`
  text-align: center;
  color: #e0e0e0;
  margin-top: 10px;

  a {
    color: #6f73c0;
    text-decoration: none;
    cursor: pointer;

    &:hover {
      text-decoration: underline;
    }
  }
`;

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToLogin?: () => void;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = observer(
  ({ isOpen, onClose, onSwitchToLogin }) => {
    const modalContext = useContext(ModalContext); // Добавьте контекст
    const [formData, setFormData] = useState<FormData>({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      username: "",
      password: "",
      confirmPassword: "",
      newsletter: false,
    });

    const [errors, setErrors] = useState<FormErrors>({});

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value, type, checked } = e.target;

      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));

      if (errors[name as keyof FormErrors]) {
        setErrors((prev) => ({
          ...prev,
          [name]: undefined,
        }));
      }
    };

    const validateForm = (): boolean => {
      const newErrors: FormErrors = {};

      if (!formData.firstName.trim()) {
        newErrors.firstName = "Имя обязательно";
      } else if (formData.firstName.trim().length < 2) {
        newErrors.firstName = "Имя должно содержать минимум 2 символа";
      }

      if (formData.lastName && formData.lastName.trim().length < 2) {
        newErrors.lastName = "Фамилия должна содержать минимум 2 символа";
      }

      if (!formData.email.trim()) {
        newErrors.email = "Email обязателен";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = "Введите корректный email";
      }

      if (!formData.phone.trim()) {
        newErrors.phone = "Телефон обязателен";
      }

      if (!formData.username.trim()) {
        newErrors.username = "Логин обязателен";
      } else if (formData.username.length < 3) {
        newErrors.username = "Логин должен содержать минимум 3 символа";
      }

      if (!formData.password) {
        newErrors.password = "Пароль обязателен";
      } else if (formData.password.length < 6) {
        newErrors.password = "Пароль должен содержать минимум 6 символов";
      } else if (!/(?=.*[a-z])(?=.*[A-Z])/.test(formData.password)) {
        newErrors.password =
          "Пароль должен содержать хотя бы одну заглавную и одну строчную букву";
      }

      if (!formData.confirmPassword) {
        newErrors.confirmPassword = "Подтверждение пароля обязательно";
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Пароли не совпадают";
      }

      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  if (validateForm()) {
    try {
      await userStore.register(
        formData.email, 
        formData.password,
        {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          username: formData.username
        }
      );
      onClose();
      resetForm();
    } catch (error) {
      console.error('Ошибка регистрации:', error);
    }
  }
};

    const resetForm = () => {
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        username: "",
        password: "",
        confirmPassword: "",
        newsletter: false,
      });
      setErrors({});
    };

    const handleCancel = () => {
      resetForm();
      onClose();
    };

    const handleSwitchToLogin = (e: React.MouseEvent) => {
      e.preventDefault();
      resetForm();
      onClose();

      if (modalContext) {
        modalContext.openModal("login");
      } else if (onSwitchToLogin) {
        onSwitchToLogin();
      }
    };

    const isFormFilled =
      formData.firstName.trim() &&
      formData.email.trim() &&
      formData.phone.trim() &&
      formData.username.trim() &&
      formData.password &&
      formData.confirmPassword;

    if (!isOpen) return null;

    return (
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalWindow onClick={(e) => e.stopPropagation()}>
          <ModalContent>
            <ModalHeader>
              <ModalTitle>Регистрация</ModalTitle>
              <CloseButton onClick={handleCancel}>×</CloseButton>
            </ModalHeader>
            <ModalForm onSubmit={handleSubmit}>
              <FormRow>
                <div>
                  <FormLabel>
                    Имя *
                    <Input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="Введите ваше имя"
                      hasError={!!errors.firstName}
                    />
                    {errors.firstName && (
                      <ErrorMessage>{errors.firstName}</ErrorMessage>
                    )}
                  </FormLabel>
                </div>
                <div>
                  <FormLabel>
                    Фамилия
                    <Input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Введите вашу фамилию"
                      hasError={!!errors.lastName}
                    />
                    {errors.lastName && (
                      <ErrorMessage>{errors.lastName}</ErrorMessage>
                    )}
                  </FormLabel>
                </div>
              </FormRow>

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
                  Телефон *
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+7 (XXX) XXX-XX-XX"
                    hasError={!!errors.phone}
                  />
                  {errors.phone && <ErrorMessage>{errors.phone}</ErrorMessage>}
                </FormLabel>
              </div>

              <div>
                <div>
                  <FormLabel>
                    Логин *
                    <Input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleInputChange}
                      placeholder="Придумайте логин"
                      hasError={!!errors.username}
                    />
                    {errors.username && (
                      <ErrorMessage>{errors.username}</ErrorMessage>
                    )}
                  </FormLabel>
                </div>
              </div>

              <FormRow>
                <div>
                  <FormLabel>
                    Пароль *
                    <Input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="Не менее 6 символов"
                      hasError={!!errors.password}
                    />
                    {errors.password && (
                      <ErrorMessage>{errors.password}</ErrorMessage>
                    )}
                  </FormLabel>
                </div>
                <div>
                  <FormLabel>
                    Подтверждение пароля *
                    <Input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      placeholder="Повторите пароль"
                      hasError={!!errors.confirmPassword}
                    />
                    {errors.confirmPassword && (
                      <ErrorMessage>{errors.confirmPassword}</ErrorMessage>
                    )}
                  </FormLabel>
                </div>
              </FormRow>

              <div>
                <FormLabelCheckbox>
                  <CheckboxInput
                    type="checkbox"
                    name="newsletter"
                    checked={formData.newsletter}
                    onChange={handleInputChange}
                  />
                  <span>Подписаться на еженедельную рассылку новинок</span>
                </FormLabelCheckbox>
              </div>

              <FooterButtons>
                <CancelButton type="button" onClick={handleCancel}>
                  Отмена
                </CancelButton>
                <SubmitButton
                  type="submit"
                  disabled={!isFormFilled}
                >
                  Зарегистрироваться
                </SubmitButton>
              </FooterButtons>

              <LoginLink>
                Уже есть аккаунт?{" "}
                <a href="#" onClick={handleSwitchToLogin}>
                  Войти
                </a>
              </LoginLink>
            </ModalForm>
          </ModalContent>
        </ModalWindow>
      </Modal>
    );
  }
);
