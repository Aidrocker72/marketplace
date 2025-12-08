import HttpClient from './http-client';
import { IProduct, IFilterOptions } from '@types';
import { IProductListResponse, IFilterRequest, ISearchRequest, ISearchResponse } from './dto';
import { API_ENDPOINTS } from '@shared/lib/constants';

class ProductApi {
  private httpClient: HttpClient;

  constructor(httpClient: HttpClient) {
    this.httpClient = httpClient;
  }

  async getAllProducts(options?: IFilterOptions) {
    const params = new URLSearchParams();

    if (options) {
      if (options.category) params.append('category', options.category);
      if (options.minPrice !== undefined) params.append('minPrice', options.minPrice.toString());
      if (options.maxPrice !== undefined) params.append('maxPrice', options.maxPrice.toString());
      if (options.minRating !== undefined) params.append('minRating', options.minRating.toString());
      if (options.sortBy) params.append('sortBy', options.sortBy);
      if (options.sortOrder) params.append('sortOrder', options.sortOrder);
    }

    const queryString = params.toString();
    const url = queryString ? `${API_ENDPOINTS.PRODUCTS}?${queryString}` : API_ENDPOINTS.PRODUCTS;

    return this.httpClient.get<IProductListResponse>(url);
  }

 async getProductById(id: string) {
    return this.httpClient.get<IProduct>(`${API_ENDPOINTS.PRODUCTS}/${id}`);
  }

  async searchProducts(query: string, options?: IFilterOptions) {
    const params = new URLSearchParams();
    params.append('q', query);
    if (options?.limit) params.append('limit', options.limit.toString());

    return this.httpClient.get<ISearchResponse>(`${API_ENDPOINTS.SEARCH}?${params.toString()}`);
  }

  async getProductsByCategory(categoryId: string, options?: IFilterOptions) {
    const params = new URLSearchParams();
    if (options) {
      if (options.minPrice !== undefined) params.append('minPrice', options.minPrice.toString());
      if (options.maxPrice !== undefined) params.append('maxPrice', options.maxPrice.toString());
      if (options.minRating !== undefined) params.append('minRating', options.minRating.toString());
      if (options.sortBy) params.append('sortBy', options.sortBy);
      if (options.sortOrder) params.append('sortOrder', options.sortOrder);
    }

    const queryString = params.toString();
    const url = queryString 
      ? `${API_ENDPOINTS.PRODUCTS}/category/${categoryId}?${queryString}` 
      : `${API_ENDPOINTS.PRODUCTS}/category/${categoryId}`;

    return this.httpClient.get<IProductListResponse>(url);
  }
}

export default ProductApi;