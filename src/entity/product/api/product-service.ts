import { IProduct, IFilterOptions } from '@types';
import { HttpClient } from '@/shared/api';
import { API_ENDPOINTS } from '@/shared/lib/constants';
import { IProductService } from '../lib/types';

class ProductService implements IProductService {
  private apiClient: HttpClient;

  constructor(apiClient: HttpClient) {
    this.apiClient = apiClient;
  }

  async getAllProducts(
    options?: IFilterOptions
  ): Promise<{ products: IProduct[]; total: number }> {
    let url = API_ENDPOINTS.PRODUCTS as string;
    const params = new URLSearchParams();

    const queryString = params.toString();
    url = queryString
      ? `${API_ENDPOINTS.PRODUCTS as string}?${queryString}`
      : `${API_ENDPOINTS.PRODUCTS as string}?limit=${options?.limit || 12}`;

    const responce = await this.apiClient.get<{ products: IProduct[] }>(url);
    return {
      products: responce.products,
      total: responce.products.length,
    };
  }

  async getProductById(id: string): Promise<IProduct> {
    return await this.apiClient.get<IProduct>(
      `${API_ENDPOINTS.PRODUCTS}/${id}`
    );
  }

  async getProductsByCategory(
    categoryId: string,
    options?: IFilterOptions
  ): Promise<{ products: IProduct[]; total: number }> {
    const params = new URLSearchParams();
    const queryString = params.toString();
    if (options) {
      if (options.minPrice !== undefined)
        params.append('minPrice', options.minPrice.toString());
      if (options.maxPrice !== undefined)
        params.append('maxPrice', options.maxPrice.toString());
      if (options.minRating !== undefined)
        params.append('minRating', options.minRating.toString());
      if (options.sortBy) params.append('sortBy', options.sortBy);
      if (options.sortOrder) params.append('sortOrder', options.sortOrder);
      if (options.limit) params.append('limit', options.limit.toString());
      if (options.page) params.append('page', options.page.toString());
    }

    const url = queryString
      ? `${API_ENDPOINTS.PRODUCTS}/category/${encodeURIComponent(
          categoryId
        )}?${queryString}`
      : `${API_ENDPOINTS.PRODUCTS}/category/${encodeURIComponent(categoryId)}`;

    const result = await this.apiClient.get<IProduct[]>(url as string);
    return {
      products: result,
      total: result.length,
    };
  }

  async searchProducts(
    query: string,
    options?: IFilterOptions
  ): Promise<{ products: IProduct[]; total: number }> {
    const params = new URLSearchParams();
    params.append('q', query);
    if (options?.limit) params.append('limit', options.limit.toString());

    const result = await this.apiClient.get<IProduct[]>(
      `${API_ENDPOINTS.PRODUCTS}?search=${encodeURIComponent(
        query
      )}&${params.toString()}`
    );
    return {
      products: result,
      total: result.length,
    };
  }
}

export default ProductService;
