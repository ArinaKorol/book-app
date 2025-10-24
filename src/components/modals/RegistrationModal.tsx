import React from "react";
import styled from "@emotion/styled";
import { useModal } from "../../context";
import { ModalWrapper } from "./ModalWrapper";

const ModalWindow = styled.div`
//   position: fixed;
//   z-index: 1000;
//   top: 0;
//   left: 0;
//   right: 0;
//   bottom: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px;
  overflow: auto;
  background-color: #18181822;
`;

const ModalContent = styled.div`
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  padding: 100px 20px 20px 30px;
`;

const ModalForm = styled.form`
  padding-inline: 130px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormLabel = styled.label`
  font-size: 17px;
  display: flex;
  flex-direction: column;
`;
const FormLabelCheckbox = styled.label`
  font-size: 20px;
  display: flex;
  gap: 10px;
`;
const FooterButtons = styled.div`
  dipslay: flex;
  flex-direction: column;
  padding: 15px;
`;

const Input = styled.input`
  padding: 10px 12px;
  border: 1px solid #6f73c0;
  border-radius: 6px;
  font-size: 14px;
`;

export const RegistrationModal: React.FC = () => {
  const { isOpen, closeModal } = useModal();
  return (
    <ModalWrapper isOpen={isOpen} onClose={closeModal} title="Регистрация">
      <ModalWindow className="modal-overlay">
        <ModalContent className="modal-content">
          <ModalForm>
            <div>
              <div>
                <div>
                  <FormLabel>
                    Имя
                    <Input
                      type="text"
                      name="firstName"
                      placeholder="Введите ваше имя"
                    />
                  </FormLabel>
                </div>
                <div>
                  <FormLabel>
                    Фамилия
                    <Input
                      type="text"
                      name="lastName"
                      placeholder="Введите вашу фамилию"
                    />
                  </FormLabel>
                </div>
              </div>

              <div>
                <FormLabel>
                  Email
                  <Input
                    type="email"
                    name="email"
                    placeholder="example@mail.com"
                  />
                </FormLabel>
              </div>
              <div>
                <FormLabel>
                  Телефон
                  <Input
                    type="tel"
                    name="phone"
                    placeholder="+7 (XXX) XXX-XX-XX"
                  />
                </FormLabel>
              </div>
            </div>
            <div>
              <FormLabel>
                Логин
                <Input
                  type="text"
                  name="username"
                  placeholder="Придумайте логин"
                />
              </FormLabel>
            </div>

            <div>
              <div>
                <FormLabel>
                  Пароль
                  <Input
                    type="password"
                    name="password"
                    placeholder="Не менее 6 символов"
                  />
                </FormLabel>
              </div>

              <div>
                <FormLabel>
                  Подтверждение пароля
                  <Input
                    type="password"
                    name="confirmPassword"
                    placeholder="Повторите пароль"
                  />
                </FormLabel>
              </div>
            </div>

            <div>
              <FormLabelCheckbox>
                <Input type="checkbox" name="newsletter" />
                <span>Подписаться на еженедельную рассылку новинок</span>
              </FormLabelCheckbox>
            </div>

            <FooterButtons>
              <button type="submit">Зарегистрироваться</button>
            </FooterButtons>

            <div>
              Уже есть аккаунт? <a href="#">Войти</a>
            </div>
          </ModalForm>
        </ModalContent>
      </ModalWindow>
    </ModalWrapper>
  );
};
