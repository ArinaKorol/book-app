// stores/userStore.ts
import { makeAutoObservable } from 'mobx';
import type { User } from '../../types'; 
import { localStorageService } from '../utils/localStorage'; 

export class UserStore {
  currentUser: User | null = null;
  isAuthenticated = false;

  constructor() {
    makeAutoObservable(this);
    // Привязываем контекст для всех методов
    this.logout = this.logout.bind(this);
    this.login = this.login.bind(this);
    this.register = this.register.bind(this);
    this.loadCurrentUser();
  }

  loadCurrentUser() {
    const user = localStorageService.getCurrentUser();
    if (user) {
      this.currentUser = user;
      this.isAuthenticated = true;
    }
  }

  async register(email: string, password: string, userData: Omit<User, 'id' | 'createdAt'>) {
    console.log('Registering user:', email, 'Password length:', password.length);
    
    const existingUser = localStorageService.getUserByEmail(email);
    if (existingUser) {
      throw new Error('Пользователь с таким email уже существует');
    }

    const newUser: User = {
      ...userData,
      id: this.generateId(),
      createdAt: new Date().toISOString()
    };

    localStorageService.addUser(newUser);
    await this.login(email, password);
  }

  async login(email: string, password: string) {
    console.log('Logging in:', email, 'Password length:', password.length);
    
    const user = localStorageService.getUserByEmail(email);
    
    if (!user) {
      throw new Error('Пользователь не найден');
    }

    this.currentUser = user;
    this.isAuthenticated = true;
    localStorageService.setCurrentUser(user);
  }

  logout() {
    console.log("Logging out");
    this.currentUser = null;
    this.isAuthenticated = false;
    localStorageService.setCurrentUser(null);
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}

export const userStore = new UserStore();