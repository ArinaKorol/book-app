export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  username: string;
  createdAt: string;
}

// types/index.ts
export interface Book {
  id: string;
  userId: string;
  title: string;
  author: string;
  description: string;
  year: number;
  pages: number;
  isFavorite?: boolean;
  isRead?: boolean; // Добавляем поле прочитано/не прочитано
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: number;
  message: string;
}