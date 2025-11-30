// components/BookList.tsx
import React, { useState } from 'react';
import styled from '@emotion/styled';
import { observer } from 'mobx-react-lite';
import { userStore } from './stores/userStore';
import { BookCard } from './Book';
import { bookStore } from './stores/bookStore';

const Container = styled.div`
  max-width: 1200px;
  margin-inline: auto;
  padding: 20px;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 12px 20px;
  margin-bottom: 20px;
  border: 2px solid #6f73c0;
  border-radius: 25px;
  background-color: #2d2d2d;
  color: white;
  font-size: 1rem;

  &::placeholder {
    color: #888;
  }
`;

const BooksContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
`;

const EmptyMessage = styled.div`
  text-align: center;
  color: #888;
  padding: 40px;
`;

const FilterInfo = styled.div`
  color: #6f73c0;
  margin-bottom: 16px;
  font-size: 0.9rem;
  text-align: center;
`;

const SortInfo = styled.div`
  color: #888;
  margin-bottom: 16px;
  font-size: 0.85rem;
  text-align: center;
  font-style: italic;
`;

export const BookList: React.FC = observer(() => {
  const [search, setSearch] = useState('');
  const { isAuthenticated } = userStore;

  // Используем sortedBooks из bookStore, который уже учитывает и фильтр и сортировку
  const booksToShow = bookStore.sortedBooks;

  // Применяем поиск к уже отсортированным книгам
  const filteredBooks = booksToShow.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase()) ||
    book.author.toLowerCase().includes(search.toLowerCase()) ||
    book.description.toLowerCase().includes(search.toLowerCase())
  );

  if (!isAuthenticated) {
    return (
      <Container>
        <EmptyMessage>Войдите для просмотра книг</EmptyMessage>
      </Container>
    );
  }

  return (
    <Container>
      <SearchInput
        placeholder="Поиск книг..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {bookStore.showOnlyFavorites && (
        <FilterInfo>
          Показаны только любимые книги ({bookStore.favoriteBooks.length})
        </FilterInfo>
      )}

      <SortInfo>
        Сортировка: {bookStore.sortDisplayName}
      </SortInfo>

      {filteredBooks.length === 0 ? (
        <EmptyMessage>
          {search 
            ? 'Ничего не найдено' 
            : bookStore.showOnlyFavorites 
              ? 'Нет любимых книг' 
              : 'Нет книг'
          }
        </EmptyMessage>
      ) : (
        <BooksContainer>
          {filteredBooks.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </BooksContainer>
      )}
    </Container>
  );
});