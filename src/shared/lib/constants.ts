// Константы для Marketplace

// API endpoints
export const API_ENDPOINTS = {
  PRODUCTS: '/products',
  CATEGORIES: '/products/categories',
  CART: '/carts',
  USERS: '/users',
  FAVORITES: '/favorites',
  SEARCH: '/products', // Поиск будет реализован через параметры запроса
} as const;

// Функции для генерации динамических URL
export const generateProductUrl = (id: string) =>
  `${API_ENDPOINTS.PRODUCTS}/${id}`;
export const generateCategoryUrl = (category: string) =>
  `${API_ENDPOINTS.PRODUCTS}/category/${category}`;
export const generateSearchUrl = (query: string) =>
  `${API_ENDPOINTS.SEARCH}?q=${encodeURIComponent(query)}`;

export const HTTP_METHODS = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  DELETE: 'DELETE',
  PATCH: 'PATCH',
} as const;

export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
} as const;

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
  DEFAULT_PAGE: 1,
} as const;

export const CACHE_CONFIG = {
  PRODUCT_CACHE_TTL: 5 * 60 * 1000,
  CATEGORY_CACHE_TTL: 10 * 60 * 1000,
  SEARCH_CACHE_TTL: 2 * 60 * 1000,
} as const;

export const EVENTS = {
  CART_UPDATED: 'cartUpdated',
  FAVORITES_UPDATED: 'favoritesUpdated',
  USER_LOGIN: 'userLogin',
  USER_LOGOUT: 'userLogout',
} as const;

// Ошибки
export const ERROR_MESSAGES = {
  PRODUCT_NOT_FOUND: 'Product not found',
  CATEGORY_NOT_FOUND: 'Category not found',
  CART_ITEM_NOT_FOUND: 'Cart item not found',
  FAVORITE_ITEM_NOT_FOUND: 'Favorite item not found',
  NETWORK_ERROR: 'Network error occurred',
  UNAUTHORIZED: 'Unauthorized access',
  INVALID_INPUT: 'Invalid input provided',
} as const;
