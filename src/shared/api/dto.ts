import { IProduct, ICategory, IReview, IFilterOptions } from '@types';

export interface IProductRequest {
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating?: {
    rate: number;
    count: number;
  };
}

export interface IProductUpdateRequest {
  title?: string;
  description?: string;
  price?: number;
  category?: string;
  image?: string;
}

// DTO для категорий
export interface ICategoryListResponse {
  categories: ICategory[];
}

export interface ICategoryRequest {
  name: string;
  description?: string;
  image?: string;
}

// DTO для фильтров
export interface IFilterRequest extends IFilterOptions {
  q?: string; // для поиска
}

// DTO для корзины
export interface ICartItemRequest {
  productId: string;
  quantity: number;
}

export interface ICartRequest {
  items: ICartItemRequest[];
}

export interface IReviewRequest {
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
}

export interface IReviewListResponse {
  reviews: IReview[];
  total: number;
  skip: number;
  limit: number;
}

// DTO для поиска
export interface ISearchRequest {
  q: string;
  limit?: number;
}

export interface ISearchResponse {
  data: IProduct[];
  total: number;
  skip: number;
  limit: number;
}
