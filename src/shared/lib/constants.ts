// Константы для Marketplace

// API endpoints
export const API_ENDPOINTS = {
  PRODUCTS: '/products',
  CATEGORIES: '/categories',
  REVIEWS: '/reviews',
  CART: '/cart',
  FAVORITES: '/favorites',
  USERS: '/users',
  SEARCH: '/search'
} as const;

// HTTP методы
export const HTTP_METHODS = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  DELETE: 'DELETE',
  PATCH: 'PATCH'
} as const;

// Статусы заказов
export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
} as const;

// Настройки пагинации
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
  DEFAULT_PAGE: 1
} as const;

// Настройки кэширования
export const CACHE_CONFIG = {
  PRODUCT_CACHE_TTL: 5 * 60 * 1000, // 5 минут
  CATEGORY_CACHE_TTL: 10 * 60 * 1000, // 10 минут
  SEARCH_CACHE_TTL: 2 * 60 * 1000 // 2 минуты
} as const;

// События
export const EVENTS = {
  CART_UPDATED: 'cartUpdated',
  FAVORITES_UPDATED: 'favoritesUpdated',
  USER_LOGIN: 'userLogin',
  USER_LOGOUT: 'userLogout'
} as const;

// Ошибки
export const ERROR_MESSAGES = {
  PRODUCT_NOT_FOUND: 'Product not found',
  CATEGORY_NOT_FOUND: 'Category not found',
  CART_ITEM_NOT_FOUND: 'Cart item not found',
  FAVORITE_ITEM_NOT_FOUND: 'Favorite item not found',
  NETWORK_ERROR: 'Network error occurred',
  UNAUTHORIZED: 'Unauthorized access',
  INVALID_INPUT: 'Invalid input provided'
} as const;