// components/BookCard.tsx
import React, { useState } from 'react';
import styled from '@emotion/styled';
import { observer } from 'mobx-react-lite';
import { userStore } from './stores/userStore';
import { bookStore } from './stores/bookStore';
import type { Book } from '../types';
import { EditBookModal } from './modals/EditBookModal';

const Card = styled.div`
  background-color: #2d2d2d;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 16px;
  border: 1px solid #3d3d3d;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    border-color: #6f73c0;
    box-shadow: 0 4px 12px rgba(111, 115, 192, 0.2);
  }
`;

const BookHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
`;

const BookTitle = styled.h3`
  color: #ffffff;
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0;
  flex: 1;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 4px;
  margin-left: 12px;
`;

const IconButton = styled.button<{ isActive?: boolean; color?: string }>`
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: ${props => props.isActive ? (props.color || '#ffd700') : '#666'};
  transition: all 0.3s ease;
  font-size: 1.5rem;
  
  &:hover {
    color: ${props => props.isActive ? (props.color || '#ffed4e') : '#888'};
    transform: scale(1.1);
  }
`;

const BookAuthor = styled.p`
  color: #b0b0b0;
  font-size: 1rem;
  margin: 0 0 12px 0;
`;

const BookDescription = styled.p`
  color: #e0e0e0;
  font-size: 0.9rem;
  line-height: 1.4;
  margin: 0 0 16px 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const BookMeta = styled.div`
  display: flex;
  gap: 16px;
  color: #888;
  font-size: 0.85rem;
  margin-bottom: 16px;
  flex-wrap: wrap;
`;

const MetaItem = styled.span`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const Badge = styled.span<{ variant: 'favorite' | 'read' }>`
  background-color: ${props => props.variant === 'favorite' ? '#ffd700' : '#6f73c0'};
  color: ${props => props.variant === 'favorite' ? '#000' : '#fff'};
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
`;

const ActionsContainer = styled.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  border-top: 1px solid #3d3d3d;
  padding-top: 16px;
`;

const ActionButton = styled.button<{ variant?: 'edit' | 'delete' }>`
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  
  ${props => props.variant === 'edit' ? `
    background-color: #6f73c0;
    color: white;
    
    &:hover {
      background-color: #5a5eaa;
    }
  ` : `
    background-color: #ff6b6b;
    color: white;
    
    &:hover {
      background-color: #ff5252;
    }
  `}

  &:disabled {
    background-color: #4a4a4a;
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

const DeleteConfirm = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  background-color: rgba(255, 107, 107, 0.1);
  border: 1px solid #ff6b6b;
  border-radius: 6px;
  padding: 12px;
  margin-top: 12px;
`;

const ConfirmText = styled.span`
  color: #ff6b6b;
  font-size: 0.85rem;
  flex-grow: 1;
`;

const ConfirmButton = styled.button<{ variant: 'confirm' | 'cancel' }>`
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  font-size: 0.8rem;
  cursor: pointer;
  
  ${props => props.variant === 'confirm' ? `
    background-color: #ff6b6b;
    color: white;
    
    &:hover {
      background-color: #ff5252;
    }
  ` : `
    background-color: transparent;
    color: #b0b0b0;
    border: 1px solid #b0b0b0;
    
    &:hover {
      background-color: #3d3d3d;
    }
  `}
`;

interface BookCardProps {
  book: Book;
}

export const BookCard: React.FC<BookCardProps> = observer(({ book }) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleDelete = async () => {
    if (isDeleting) return;
    
    setIsDeleting(true);
    try {
      await bookStore.deleteBook(book.id);
      setShowDeleteConfirm(false);
    } catch (error) {
      console.error('Ошибка при удалении книги:', error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleEdit = () => {
    setIsEditModalOpen(true);
  };

  const handleEditClose = () => {
    setIsEditModalOpen(false);
  };

  const handleToggleFavorite = () => {
    bookStore.toggleFavorite(book.id);
  };

  const handleToggleRead = () => {
    bookStore.toggleRead(book.id);
  };

  const isBookOwner = userStore.currentUser?.id === book.userId;

  if (!isBookOwner) {
    return (
      <Card>
        <BookHeader>
          <BookTitle>{book.title}</BookTitle>
          <div>
            {book.isFavorite && <Badge variant="favorite">Любимая</Badge>}
            {book.isRead && <Badge variant="read">Прочитано</Badge>}
          </div>
        </BookHeader>
        <BookAuthor>Автор: {book.author}</BookAuthor>
        <BookDescription>{book.description}</BookDescription>
        <BookMeta>
          <MetaItem>Год: {book.year}</MetaItem>
          <MetaItem>Страниц: {book.pages}</MetaItem>
        </BookMeta>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <BookHeader>
          <BookTitle>{book.title}</BookTitle>
          <ActionButtons>
            <IconButton 
              isActive={book.isRead}
              color="#6f73c0"
              onClick={handleToggleRead}
              title={book.isRead ? 'Отметить как непрочитанную' : 'Отметить как прочитанную'}
            >
              {book.isRead ? '📖' : '📘'}
            </IconButton>
            <IconButton 
              isActive={book.isFavorite}
              onClick={handleToggleFavorite}
              title={book.isFavorite ? 'Убрать из любимых' : 'Добавить в любимые'}
            >
              {book.isFavorite ? '★' : '☆'}
            </IconButton>
          </ActionButtons>
        </BookHeader>
        
        <BookAuthor>Автор: {book.author}</BookAuthor>
        <BookDescription>{book.description}</BookDescription>
        
        <BookMeta>
          <MetaItem>Год: {book.year}</MetaItem>
          <MetaItem>Страниц: {book.pages}</MetaItem>
          <MetaItem>
            Создано: {new Date(book.createdAt).toLocaleDateString('ru-RU')}
          </MetaItem>
          {book.isFavorite && (
            <MetaItem>
              <Badge variant="favorite">Любимая</Badge>
            </MetaItem>
          )}
          {book.isRead && (
            <MetaItem>
              <Badge variant="read">Прочитано</Badge>
            </MetaItem>
          )}
        </BookMeta>

        <ActionsContainer>
          <ActionButton variant="edit" onClick={handleEdit}>
            Редактировать
          </ActionButton>
          
          {!showDeleteConfirm ? (
            <ActionButton variant="delete" onClick={() => setShowDeleteConfirm(true)}>
              Удалить
            </ActionButton>
          ) : (
            <DeleteConfirm>
              <ConfirmText>Удалить книгу?</ConfirmText>
              <ConfirmButton 
                variant="confirm" 
                onClick={handleDelete}
                disabled={isDeleting}
              >
                {isDeleting ? 'Удаление...' : 'Да'}
              </ConfirmButton>
              <ConfirmButton 
                variant="cancel" 
                onClick={() => setShowDeleteConfirm(false)}
                disabled={isDeleting}
              >
                Отмена
              </ConfirmButton>
            </DeleteConfirm>
          )}
        </ActionsContainer>
      </Card>

      <EditBookModal
        isOpen={isEditModalOpen}
        onClose={handleEditClose}
        book={book}
      />
    </>
  );
});