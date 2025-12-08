// Общие типы и интерфейсы для сервисов

import { IProduct, ICategory, IReview, IFilterOptions, ICartItem } from '@types';

// Интерфейсы для сервисов
export interface IProductService {
  getAllProducts(options?: IFilterOptions): Promise<{ products: IProduct[]; total: number }>;
  getProductById(id: string): Promise<IProduct>;
  getProductsByCategory(categoryId: string, options?: IFilterOptions): Promise<{ products: IProduct[]; total: number }>;
  searchProducts(query: string, options?: IFilterOptions): Promise<{ products: IProduct[]; total: number }>;
}

export interface ICategoryService {
  getAllCategories(): Promise<ICategory[]>;
  getCategoryById(id: string): Promise<ICategory>;
}

export interface ICartService {
  getCartItems(): ICartItem[];
  addToCart(product: IProduct, quantity?: number): void;
  removeFromCart(productId: string): void;
  updateQuantity(productId: string, quantity: number): void;
  clearCart(): void;
  getTotalItems(): number;
 getTotalPrice(): number;
}

export interface IFavoriteService {
  getFavorites(): IProduct[];
  toggleFavorite(product: IProduct): void;
  isFavorite(productId: string): boolean;
  removeFavorite(productId: string): void;
}

export interface IReviewService {
  getReviewsByProduct(productId: string): Promise<IReview[]>;
  addReview(review: Omit<IReview, 'id' | 'createdAt'>): Promise<IReview>;
  deleteReview(reviewId: string): Promise<void>;
}

// Общие типы для HTTP клиента
export interface IHttpClient {
  get<T>(url: string, options?: RequestInit): Promise<T>;
  post<T>(url: string, data?: any, options?: RequestInit): Promise<T>;
  put<T>(url: string, data?: any, options?: RequestInit): Promise<T>;
  delete<T>(url: string, options?: RequestInit): Promise<T>;
}

// Типы для конфигурации
export interface IAppConfig {
  apiUrl: string;
  defaultPageSize: number;
}

// Экспортируем ICartItem для использования в других местах
export type { ICartItem };