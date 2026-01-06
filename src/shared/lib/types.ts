import {
  IProduct,
  ICategory,
  IReview,
  IFilterOptions,
  ICartItem,
} from '@types';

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

export interface IHttpClient {
  get<T>(url: string, options?: RequestInit): Promise<T>;
  post<T>(url: string, data?: any, options?: RequestInit): Promise<T>;
  put<T>(url: string, data?: any, options?: RequestInit): Promise<T>;
  delete<T>(url: string, options?: RequestInit): Promise<T>;
}

export interface IAppConfig {
  apiUrl: string;
  defaultPageSize: number;
  useMockData?: boolean;
}

export interface IPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface IApiResponse<T> {
  data: T;
  pagination?: IPagination;
  success: boolean;
  message?: string;
}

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

export interface IFavoritesState {
  favoriteIds: string[];
  toggleFavorite: (productId: string) => void;
  addFavorite: (productId: string) => void;
  removeFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  getFavorites: () => string[];
}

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
  fetchProductsByIds: (ids: string[]) => Promise<IProduct[]>;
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
