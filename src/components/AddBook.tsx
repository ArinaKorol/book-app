// Пример использования в родительском компоненте
import React, { useState } from "react";
import { CreateBookModal } from "./modals/CreateBookModal";

interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  publicationYear: number;
  genre: string;
  description: string;
  coverImage?: string;
}

export const ParentComponent: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [books, setBooks] = useState<Book[]>([]);

  const handleBookCreate = (bookData: Omit<Book, "id">) => {
    const newBook: Book = {
      ...bookData,
      id: crypto.randomUUID() // или другой способ генерации ID
    };
    
    setBooks(prev => [...prev, newBook]);
    console.log("Новая книга добавлена:", newBook);
  };

  return (
    <div>
      <button onClick={() => setIsModalOpen(true)}>
        Добавить книгу
      </button>
      
      <CreateBookModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onBookCreate={handleBookCreate}
      />
    </div>
  );
};