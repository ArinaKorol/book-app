// stores/bookStore.ts
import { makeAutoObservable } from 'mobx';
import type { Book } from '../../types'; 
import { localStorageService } from '../utils/localStorage'; 
import { userStore } from './userStore';

export type SortOption = 'title' | 'author' | 'createdAt' | 'description' | 'isRead';

export class BookStore {
  userBooks: Book[] = [];
  showOnlyFavorites = false;
  sortBy: SortOption = 'createdAt';
  sortDirection: 'asc' | 'desc' = 'desc';

  constructor() {
    makeAutoObservable(this);
    this.loadUserBooks();
  }

  loadUserBooks() {
    if (userStore.currentUser && userStore.currentUser.id) { 
      this.userBooks = localStorageService.getBooksByUserId(userStore.currentUser.id);
    }
  }

  createBook(bookData: Omit<Book, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) {
    if (!userStore.currentUser || !userStore.currentUser.id) {
      throw new Error('Необходимо авторизоваться');
    }

    const newBook: Book = {
      ...bookData,
      id: this.generateId(),
      userId: userStore.currentUser.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isFavorite: false,
      isRead: false // По умолчанию книга не прочитана
    };

    localStorageService.addBook(newBook);
    this.userBooks.push(newBook);
  }

  updateBook(bookId: string, bookData: Partial<Book>) {
    const bookIndex = this.userBooks.findIndex(book => book.id === bookId);
    if (bookIndex === -1) return;

    const updatedBook: Book = {
      ...this.userBooks[bookIndex],
      ...bookData,
      updatedAt: new Date().toISOString()
    };

    localStorageService.updateBook(updatedBook);
    this.userBooks[bookIndex] = updatedBook;
  }

  toggleFavorite(bookId: string) {
    const bookIndex = this.userBooks.findIndex(book => book.id === bookId);
    if (bookIndex === -1) return;

    const updatedBook: Book = {
      ...this.userBooks[bookIndex],
      isFavorite: !this.userBooks[bookIndex].isFavorite,
      updatedAt: new Date().toISOString()
    };

    localStorageService.updateBook(updatedBook);
    this.userBooks[bookIndex] = updatedBook;
  }

  toggleRead(bookId: string) {
    const bookIndex = this.userBooks.findIndex(book => book.id === bookId);
    if (bookIndex === -1) return;

    const updatedBook: Book = {
      ...this.userBooks[bookIndex],
      isRead: !this.userBooks[bookIndex].isRead,
      updatedAt: new Date().toISOString()
    };

    localStorageService.updateBook(updatedBook);
    this.userBooks[bookIndex] = updatedBook;
  }

  deleteBook(bookId: string) {
    this.userBooks = this.userBooks.filter(book => book.id !== bookId);
    localStorageService.deleteBook(bookId);
  }

  toggleShowOnlyFavorites() {
    this.showOnlyFavorites = !this.showOnlyFavorites;
  }

  setSortBy(sortOption: SortOption) {
    if (this.sortBy === sortOption) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = sortOption;
      this.sortDirection = 'asc';
    }
  }

  // Получаем отсортированные книги с учетом фильтра
  get sortedBooks(): Book[] {
    const booksToSort = this.showOnlyFavorites ? this.favoriteBooks : this.userBooks;
    
    return booksToSort.slice().sort((a, b) => {
      let aValue: string | number | boolean;
      let bValue: string | number | boolean;

      switch (this.sortBy) {
        case 'title':
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
          break;
        case 'author':
          aValue = a.author.toLowerCase();
          bValue = b.author.toLowerCase();
          break;
        case 'description':
          aValue = a.description.toLowerCase();
          bValue = b.description.toLowerCase();
          break;
        case 'createdAt':
          aValue = new Date(a.createdAt).getTime();
          bValue = new Date(b.createdAt).getTime();
          break;
        case 'isRead':
          aValue = a.isRead ? 1 : 0;
          bValue = b.isRead ? 1 : 0;
          break;
        default:
          return 0;
      }

      let result = 0;
      if (aValue < bValue) result = -1;
      if (aValue > bValue) result = 1;

      return this.sortDirection === 'desc' ? -result : result;
    });
  }

  get filteredBooks(): Book[] {
    return this.sortedBooks;
  }

  get favoriteBooks(): Book[] {
    return this.userBooks.filter(book => book.isFavorite);
  }

  // Получаем прочитанные книги
  get readBooks(): Book[] {
    return this.userBooks.filter(book => book.isRead);
  }

  // Получаем непрочитанные книги
  get unreadBooks(): Book[] {
    return this.userBooks.filter(book => !book.isRead);
  }

  // Прогресс чтения (в процентах)
  get readingProgress(): number {
    if (this.userBooks.length === 0) return 0;
    return Math.round((this.readBooks.length / this.userBooks.length) * 100);
  }

  // Общее количество страниц в прочитанных книгах
  get totalReadPages(): number {
    return this.readBooks.reduce((total, book) => total + book.pages, 0);
  }

  // Поиск книг с учетом фильтра и сортировки
  searchBooks(query: string): Book[] {
    const booksToSearch = this.showOnlyFavorites ? this.favoriteBooks : this.userBooks;
    
    if (!query.trim()) {
      return this.sortedBooks;
    }

    const searchTerm = query.toLowerCase();
    const filtered = booksToSearch.filter(book =>
      book.title.toLowerCase().includes(searchTerm) ||
      book.author.toLowerCase().includes(searchTerm) ||
      book.description.toLowerCase().includes(searchTerm)
    );

    return this.applySorting(filtered);
  }

  // Вспомогательный метод для применения сортировки
  private applySorting(books: Book[]): Book[] {
    return books.slice().sort((a, b) => {
      let aValue: string | number | boolean;
      let bValue: string | number | boolean;

      switch (this.sortBy) {
        case 'title':
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
          break;
        case 'author':
          aValue = a.author.toLowerCase();
          bValue = b.author.toLowerCase();
          break;
        case 'description':
          aValue = a.description.toLowerCase();
          bValue = b.description.toLowerCase();
          break;
        case 'createdAt':
          aValue = new Date(a.createdAt).getTime();
          bValue = new Date(b.createdAt).getTime();
          break;
        case 'isRead':
          aValue = a.isRead ? 1 : 0;
          bValue = b.isRead ? 1 : 0;
          break;
        default:
          return 0;
      }

      let result = 0;
      if (aValue < bValue) result = -1;
      if (aValue > bValue) result = 1;

      return this.sortDirection === 'desc' ? -result : result;
    });
  }

  get sortDisplayName(): string {
    const direction = this.sortDirection === 'asc' ? '↑' : '↓';
    switch (this.sortBy) {
      case 'title':
        return `Название ${direction}`;
      case 'author':
        return `Автор ${direction}`;
      case 'description':
        return `Описание ${direction}`;
      case 'createdAt':
        return `Дата ${direction}`;
      case 'isRead':
        return `Статус ${direction}`;
      default:
        return 'Сортировка';
    }
  }

  getBooksByYear(year: number): Book[] {
    const booksToFilter = this.showOnlyFavorites ? this.favoriteBooks : this.userBooks;
    return this.applySorting(booksToFilter.filter(book => book.year === year));
  }

  getBooksByAuthor(author: string): Book[] {
    const booksToFilter = this.showOnlyFavorites ? this.favoriteBooks : this.userBooks;
    return this.applySorting(booksToFilter.filter(book => 
      book.author.toLowerCase().includes(author.toLowerCase())
    ));
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}

export const bookStore = new BookStore();