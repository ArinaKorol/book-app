export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  publicationYear: number;
  genre: string;
  description: string;
  coverImage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  favoriteBooks: string[]; // array of book IDs
  createdAt: string;
}

export interface LibraryData {
  books: Book[];
  users: User[];
  currentUser: string | null; // current user ID
}