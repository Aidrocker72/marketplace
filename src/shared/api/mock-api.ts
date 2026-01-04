// Mock API сервис для локальной разработки

import { IProduct, ICategory } from '@types';
import {
  MOCK_PRODUCTS,
  MOCK_CATEGORIES,
  generateMockProducts,
} from '@shared/lib/mock-data';

export interface IMockApi {
  getAllProducts(
    limit?: number,
    skip?: number,
    filters?: {
      minPrice?: number;
      maxPrice?: number;
      minRating?: number;
      category?: string;
    }
  ): Promise<{ products: IProduct[]; total: number }>;
  getProductById(id: string): Promise<IProduct>;
  getProductsByCategory(
    category: string,
    limit?: number,
    skip?: number,
    filters?: { minPrice?: number; maxPrice?: number; minRating?: number }
  ): Promise<{ products: IProduct[]; total: number }>;
  getAllCategories(): Promise<ICategory[]>;
  getCategoryById(id: string): Promise<ICategory>;
  searchProducts(query: string): Promise<IProduct[]>;
}

export class MockApi implements IMockApi {
  private allProducts: IProduct[] = [
    ...MOCK_PRODUCTS,
    ...generateMockProducts(50, MOCK_PRODUCTS.length),
  ];

  async getAllProducts(
    limit: number = 12,
    skip: number = 0,
    filters?: {
      minPrice?: number;
      maxPrice?: number;
      minRating?: number;
      category?: string;
    }
  ): Promise<{ products: IProduct[]; total: number }> {
    // Имитация задержки сети
    await new Promise(resolve => setTimeout(resolve, 300));

    let filteredProducts = this.allProducts;

    // Применяем фильтры
    if (filters) {
      if (filters.minPrice !== undefined) {
        filteredProducts = filteredProducts.filter(
          p => p.price >= filters.minPrice!
        );
      }
      if (filters.maxPrice !== undefined) {
        filteredProducts = filteredProducts.filter(
          p => p.price <= filters.maxPrice!
        );
      }
      if (filters.minRating !== undefined) {
        filteredProducts = filteredProducts.filter(
          p => p.rating.rate >= filters.minRating!
        );
      }
      if (filters.category) {
        filteredProducts = filteredProducts.filter(
          p => p.category === filters.category
        );
      }
    }

    const start = skip;
    const end = start + limit;
    const products = filteredProducts.slice(start, end);

    return {
      products,
      total: filteredProducts.length,
    };
  }

  async getProductById(id: string): Promise<IProduct> {
    // Имитация задержки сети
    await new Promise(resolve => setTimeout(resolve, 200));

    const product = this.allProducts.find(p => p.id === id);
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }

  async getProductsByCategory(
    category: string,
    limit: number = 12,
    skip: number = 0,
    filters?: { minPrice?: number; maxPrice?: number; minRating?: number }
  ): Promise<{ products: IProduct[]; total: number }> {
    // Имитация задержки сети
    await new Promise(resolve => setTimeout(resolve, 300));

    let categoryProducts = this.allProducts.filter(
      p => p.category === category
    );

    // Применяем фильтры
    if (filters) {
      if (filters.minPrice !== undefined) {
        categoryProducts = categoryProducts.filter(
          p => p.price >= filters.minPrice!
        );
      }
      if (filters.maxPrice !== undefined) {
        categoryProducts = categoryProducts.filter(
          p => p.price <= filters.maxPrice!
        );
      }
      if (filters.minRating !== undefined) {
        categoryProducts = categoryProducts.filter(
          p => p.rating.rate >= filters.minRating!
        );
      }
    }

    const start = skip;
    const end = start + limit;
    const products = categoryProducts.slice(start, end);

    return {
      products,
      total: categoryProducts.length,
    };
  }

  async getAllCategories(): Promise<ICategory[]> {
    // Имитация задержки сети
    await new Promise(resolve => setTimeout(resolve, 200));

    return MOCK_CATEGORIES;
  }

  async getCategoryById(id: string): Promise<ICategory> {
    // Имитация задержки сети
    await new Promise(resolve => setTimeout(resolve, 150));

    const category = MOCK_CATEGORIES.find(c => c.id === id || c.name === id);
    if (!category) {
      throw new Error('Category not found');
    }
    return category;
  }

  async searchProducts(query: string): Promise<IProduct[]> {
    // Имитация задержки сети
    await new Promise(resolve => setTimeout(resolve, 400));

    const lowerQuery = query.toLowerCase();
    return this.allProducts.filter(
      product =>
        product.title.toLowerCase().includes(lowerQuery) ||
        product.description.toLowerCase().includes(lowerQuery) ||
        product.category.toLowerCase().includes(lowerQuery)
    );
  }
}
