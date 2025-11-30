import type { Book, User } from "../../types";

const STORAGE_KEYS = {
  CURRENT_USER: 'currentUser',
  BOOKS: 'books',
  USERS: 'users'
} as const;

export const localStorageService = {
  getUsers(): User[] {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    } catch {
      return [];
    }
  },

  saveUsers(users: User[]): void {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  },

  addUser(user: User): void {
    const users = this.getUsers();
    users.push(user);
    this.saveUsers(users);
  },

  getUserByEmail(email: string): User | undefined {
    const users = this.getUsers();
    return users.find(u => u.email === email);
  },

  getCurrentUser(): User | null {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER) || 'null');
    } catch {
      return null;
    }
  },

  setCurrentUser(user: User | null): void {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  },

  getBooks(): Book[] {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKS) || '[]');
    } catch {
      return [];
    }
  },

  saveBooks(books: Book[]): void {
    localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
  },

  addBook(book: Book): void {
    const books = this.getBooks();
    books.push(book);
    this.saveBooks(books);
  },

  getBooksByUserId(userId: string): Book[] {
    const books = this.getBooks();
    return books.filter(book => book.userId === userId);
  },

  updateBook(updatedBook: Book): void {
    const books = this.getBooks();
    const index = books.findIndex(book => book.id === updatedBook.id);
    if (index !== -1) {
      books[index] = updatedBook;
      this.saveBooks(books);
    }
  },

  deleteBook(bookId: string): void {
    const books = this.getBooks();
    const filteredBooks = books.filter(book => book.id !== bookId);
    this.saveBooks(filteredBooks);
  }
};