import { IAppConfig } from '@shared/lib/types';

export const APP_CONFIG: IAppConfig = {
  apiUrl: import.meta.env.VITE_API_URL || 'https://fakestoreapi.com',
  defaultPageSize: 12,
  useMockData: import.meta.env.VITE_USE_MOCK_DATA === 'true' || false,
};

export const APP_CONSTANTS = {
  STORAGE_KEYS: {
    CART: 'marketplace_cart',
    FAVORITES: 'marketplace_favorites',
    USER_PREFERENCES: 'marketplace_user_preferences',
  },
  CACHE_KEYS: {
    PRODUCTS: 'products_cache',
    CATEGORIES: 'categories_cache',
    PRODUCT_DETAIL: 'product_detail_',
  },
  EVENTS: {
    CART_UPDATED: 'cart_updated',
    FAVORITES_UPDATED: 'favorites_updated',
    USER_LOGIN: 'user_login',
    USER_LOGOUT: 'user_logout',
  },
};
