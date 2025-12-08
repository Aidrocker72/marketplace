// Основные типы и интерфейсы для Marketplace

export interface IProduct {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
 image: string;
 rating: {
    rate: number;
    count: number;
 };
  discountPercentage?: number;
  stock?: number;
  brand?: string;
  thumbnail?: string;
 images?: string[];
}

export interface ICategory {
  id: string;
  name: string;
  description?: string;
  image?: string;
  productCount?: number;
}

export interface IUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role?: 'user' | 'admin' | 'seller';
}

export interface ICartItem {
  product: IProduct;
  quantity: number;
}

export interface IOrder {
  id: string;
  userId: string;
  items: ICartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

export interface IReview {
  id: string;
  productId: string;
  userId: string;
 userName: string;
 rating: number;
  comment: string;
  createdAt: string;
}

export interface IFilterOptions {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  sortBy?: 'price' | 'rating' | 'name' | 'date';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  page?: number;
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