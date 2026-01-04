// Общие типы и интерфейсы для приложения

import {
  IProduct,
  ICategory,
  IUser,
  IReview,
  IFilterOptions,
  ICartItem,
} from '@types';

// Интерфейсы для сервисов
export interface IProductService {
  getAllProducts(
    options?: IFilterOptions
  ): Promise<{ products: IProduct[]; total: number }>;
  getProductById(id: string): Promise<IProduct>;
  getProductsByCategory(
    categoryId: string,
    options?: IFilterOptions
  ): Promise<{ products: IProduct[]; total: number }>;
  searchProducts(
    query: string,
    options?: IFilterOptions
  ): Promise<{ products: IProduct[]; total: number }>;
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
  useMockData?: boolean;
}

// Типы для фильтров
// IFilterOptions уже определен в @types

// Типы для пагинации
export interface IPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// Типы для ответов API
export interface IApiResponse<T> {
  data: T;
  pagination?: IPagination;
  success: boolean;
  message?: string;
}

// Типы для состояния корзины
export interface ICartState {
  items: ICartItem[];
  totalItems: number;
  totalPrice: number;
  addItem: (product: IProduct, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

// Типы для состояния избранного
export interface IFavoritesState {
  favoriteIds: string[];
  toggleFavorite: (productId: string) => void;
  addFavorite: (productId: string) => void;
  removeFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  getFavorites: () => string[];
}

// Типы для хуков
export interface IUseProductsReturn {
  products: IProduct[];
  loading: boolean;
  error: string | null;
  total: number;
  page: number;
  limit: number;
  filters: IFilterOptions;
  fetchProducts: (options?: IFilterOptions) => Promise<void>;
  updateFilters: (newFilters: IFilterOptions) => void;
  updatePage: (newPage: number) => void;
  refetch: () => Promise<void>;
}

export interface IUseCartReturn {
  items: ICartItem[];
  totalItems: number;
  totalPrice: number;
  addItem: (product: IProduct, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (productId: string) => boolean;
  getItemQuantity: (productId: string) => number;
}

export interface IUseFavoritesReturn {
  favoriteIds: string[];
  toggleFavorite: (product: IProduct) => void;
  addFavorite: (product: IProduct) => void;
  removeFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  getFavorites: () => string[];
}
