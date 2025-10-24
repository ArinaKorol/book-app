import React from 'react';
import styled from '@emotion/styled';
import { ModalWrapper } from './ModalWrapper';
import { useModal } from '../../context';
// import { useState } from 'react';

const ModalWindowCreateBook = styled.div`
  position: fixed;
  z-index: 1000;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  justifyContent: center;
  alignItems: center;
  padding: 120px;
  overflow: auto
`

const ModalContent = styled.div`
  background-color: ${({theme}) => theme.colors.primary};
  border-radius: 20px;
`

const ModalTitle = styled.h2`
  color: #6f73c0;
  font-size: 2rem;
  font-weight: 600;
`

// const CloseButton = styled.button`
//   padding: 5px 12px; 
// `

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
`
const ModalForm = styled.form`
  padding-inline: 200px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`

const FormLabel = styled.label`
  font-size: 20px;
  display: flex;
  flex-direction: column;

`

const FooterButtons = styled.footer`
  dipslay: flex;
  flex-direction: row;
  gap: 10px;
  padding: 15px;
`

const Input = styled.input`
  padding: 10px 12px;
  border: 1px solid #6f73c0;
  border-radius: 6px;
  font-size: 14px;
`

const Textarea = styled.textarea`
padding: 10px 12px;
  border: 1px solid #6f73c0;
  border-radius: 6px;
  font-size: 14px;
`


export const CreateBookModal: React.FC = () => {
  const { isOpen, closeModal } = useModal();
  const currentYear = new Date().getFullYear();
  return (
    <>
    <ModalWrapper isOpen={isOpen} onClose={closeModal} title="Создать новую книгу">
      <ModalWindowCreateBook>
        <ModalContent>
          <ModalHeader>
            <ModalTitle>Добавить новую книгу</ModalTitle>
          </ModalHeader>

          <ModalForm>
            <div>
              <FormLabel>
                Название книги *
                <Input
                  type="text"
                  name="title"
                  placeholder="Введите название книги"
                />
              </FormLabel>
            </div>

            <div>
              <FormLabel>
                Автор *
                <Input
                  type="text"
                  name="author"
                  placeholder="Введите автора"
                />
              </FormLabel>
            </div>

            <div>
              <FormLabel>
                ISBN *
                <Input
                  type="text"
                  name="isbn"
                  placeholder="Введите ISBN (10 или 13 цифр)"
                />
              </FormLabel>
            </div>

            <div>
              <div>
                <FormLabel>
                  Год публикации *
                  <Input
                    type="number"
                    name="publicationYear"
                    defaultValue={currentYear}
                    min="1000"
                    max={currentYear}
                    placeholder='asd'
                  />
                </FormLabel>
              </div>

              <div>
                <FormLabel>
                  Жанр *
                  <Input
                    type="text"
                    name="genre"
                    placeholder="Например: Фантастика"
                  />
                </FormLabel>
              </div>
            </div>

            <div>
              <FormLabel>
                Описание *
                <Textarea
                  name="description"
                  rows={4}
                  placeholder="Опишите содержание книги..."
                />
              </FormLabel>
            </div>

            <div>
              <FormLabel>
                Обложка книги (URL)
                <Input
                  type="url"
                  name="coverImage"
                  placeholder="https://example.com/cover.jpg"
                />
              </FormLabel>
            </div>

            <FooterButtons>
              <button
                type="submit"
              >
                Добавить книгу
              </button>
            </FooterButtons>

          </ModalForm>
        </ModalContent>
      </ModalWindowCreateBook>
    </ModalWrapper>

    </>
  );
};
