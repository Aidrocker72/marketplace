import HttpClient from './http-client';
import { IProduct, IFilterOptions } from '@types';
import {
  IProductListResponse,
  IFilterRequest,
  ISearchRequest,
  ISearchResponse,
} from './dto';
import { API_ENDPOINTS } from '@shared/lib/constants';
import { MockApi } from './mock-api';

class EnhancedProductApi {
  private httpClient: HttpClient;
  private mockApi: MockApi;
  private useMock: boolean = false;

  constructor(httpClient: HttpClient) {
    this.httpClient = httpClient;
    this.mockApi = new MockApi();

    // Проверяем доступность API и решаем, использовать ли mock
    this.checkApiAvailability().catch(console.error);
  }

  private async checkApiAvailability() {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      const response = await fetch(
        `${
          import.meta.env.VITE_API_URL || 'https://fakestoreapi.com'
        }/products?limit=1`,
        {
          signal: controller.signal,
        }
      );

      clearTimeout(timeoutId);
      this.useMock = !response.ok;
    } catch (error) {
      console.warn('API недоступен, используется mock-данные:', error);
      this.useMock = true;
    }
  }

  async getAllProducts(options?: IFilterOptions) {
    if (this.useMock) {
      const limit = options?.limit || 12;
      const skip = ((options?.page || 1) - 1) * limit;
      return await this.mockApi.getAllProducts(limit, skip);
    }

    let url = API_ENDPOINTS.PRODUCTS;
    const params = new URLSearchParams();

    if (options) {
      if (options.category) params.append('category', options.category);
      if (options.minPrice !== undefined)
        params.append('minPrice', options.minPrice.toString());
      if (options.maxPrice !== undefined)
        params.append('maxPrice', options.maxPrice.toString());
      if (options.minRating !== undefined)
        params.append('minRating', options.minRating.toString());
      if (options.sortBy) params.append('sortBy', options.sortBy);
      if (options.sortOrder) params.append('sortOrder', options.sortOrder);
      if (options.limit) params.append('_limit', options.limit.toString());
      if (options.page) params.append('_page', options.page.toString());
    }

    const queryString = params.toString();
    url = queryString
      ? `${API_ENDPOINTS.PRODUCTS}?${queryString}`
      : `${API_ENDPOINTS.PRODUCTS}?limit=${options?.limit || 12}`;

    try {
      const result = await this.httpClient.get<IProduct[]>(url);
      return {
        products: result,
        total: result.length, // В реальном API это будет получено из заголовков или отдельного запроса
      };
    } catch (error) {
      console.warn('Ошибка при запросе к API, используется mock:', error);
      this.useMock = true;
      const limit = options?.limit || 12;
      const skip = ((options?.page || 1) - 1) * limit;
      return await this.mockApi.getAllProducts(limit, skip);
    }
  }

  async getProductById(id: string) {
    if (this.useMock) {
      return await this.mockApi.getProductById(id);
    }

    try {
      return await this.httpClient.get<IProduct>(
        `${API_ENDPOINTS.PRODUCTS}/${id}`
      );
    } catch (error) {
      console.warn(
        `Ошибка при запросе продукта ${id}, используется mock:`,
        error
      );
      this.useMock = true;
      return await this.mockApi.getProductById(id);
    }
  }

  async searchProducts(query: string, options?: IFilterOptions) {
    if (this.useMock) {
      return { products: await this.mockApi.searchProducts(query), total: 0 };
    }

    const params = new URLSearchParams();
    params.append('q', query);
    if (options?.limit) params.append('limit', options.limit.toString());

    try {
      const result = await this.httpClient.get<IProduct[]>(
        `${API_ENDPOINTS.PRODUCTS}?search=${encodeURIComponent(
          query
        )}&${params.toString()}`
      );
      return {
        products: result,
        total: result.length,
      };
    } catch (error) {
      console.warn('Ошибка при поиске, используется mock:', error);
      this.useMock = true;
      return { products: await this.mockApi.searchProducts(query), total: 0 };
    }
  }

  async getProductsByCategory(categoryId: string, options?: IFilterOptions) {
    if (this.useMock) {
      const limit = options?.limit || 12;
      const skip = ((options?.page || 1) - 1) * limit;
      return await this.mockApi.getProductsByCategory(categoryId, limit, skip);
    }

    const params = new URLSearchParams();
    if (options) {
      if (options.minPrice !== undefined)
        params.append('minPrice', options.minPrice.toString());
      if (options.maxPrice !== undefined)
        params.append('maxPrice', options.maxPrice.toString());
      if (options.minRating !== undefined)
        params.append('minRating', options.minRating.toString());
      if (options.sortBy) params.append('sortBy', options.sortBy);
      if (options.sortOrder) params.append('sortOrder', options.sortOrder);
      if (options.limit) params.append('_limit', options.limit.toString());
      if (options.page) params.append('_page', options.page.toString());
    }

    const queryString = params.toString();
    const url = queryString
      ? `${API_ENDPOINTS.PRODUCTS}/category/${encodeURIComponent(
          categoryId
        )}?${queryString}`
      : `${API_ENDPOINTS.PRODUCTS}/category/${encodeURIComponent(categoryId)}`;

    try {
      const result = await this.httpClient.get<IProduct[]>(url);
      return {
        products: result,
        total: result.length,
      };
    } catch (error) {
      console.warn(
        `Ошибка при запросе категории ${categoryId}, используется mock:`,
        error
      );
      this.useMock = true;
      const limit = options?.limit || 12;
      const skip = ((options?.page || 1) - 1) * limit;
      return await this.mockApi.getProductsByCategory(categoryId, limit, skip);
    }
  }
}

export default EnhancedProductApi;
