import { IProduct, IFilterOptions } from '@types';
import { IProductService } from '@shared/lib/types';
import ProductApi from '@shared/api/product-api';
import { CACHE_CONFIG } from '@shared/lib/constants';

class ProductService implements IProductService {
  private productApi: ProductApi;
  private cache: Map<string, { data: any; timestamp: number }>;

  constructor(productApi: ProductApi) {
    this.productApi = productApi;
    this.cache = new Map();
  }

  private isCacheValid(timestamp: number): boolean {
    return Date.now() - timestamp < CACHE_CONFIG.PRODUCT_CACHE_TTL;
  }

  private generateCacheKey(method: string, params?: any): string {
    return `${method}_${JSON.stringify(params || {})}`;
  }

  async getAllProducts(options?: IFilterOptions): Promise<{ products: IProduct[]; total: number }> {
    const cacheKey = this.generateCacheKey('getAllProducts', options);
    const cached = this.cache.get(cacheKey);

    if (cached && this.isCacheValid(cached.timestamp)) {
      return cached.data;
    }

    const response = await this.productApi.getAllProducts(options);
    const result = {
      products: response.products,
      total: response.total
    };

    this.cache.set(cacheKey, { data: result, timestamp: Date.now() });

    return result;
 }

  async getProductById(id: string): Promise<IProduct> {
    const cacheKey = this.generateCacheKey('getProductById', { id });
    const cached = this.cache.get(cacheKey);

    if (cached && this.isCacheValid(cached.timestamp)) {
      return cached.data;
    }

    const product = await this.productApi.getProductById(id);
    this.cache.set(cacheKey, { data: product, timestamp: Date.now() });

    return product;
 }

  async getProductsByCategory(categoryId: string, options?: IFilterOptions): Promise<{ products: IProduct[]; total: number }> {
    const cacheKey = this.generateCacheKey('getProductsByCategory', { categoryId, options });
    const cached = this.cache.get(cacheKey);

    if (cached && this.isCacheValid(cached.timestamp)) {
      return cached.data;
    }

    const response = await this.productApi.getProductsByCategory(categoryId, options);
    const result = {
      products: response.products,
      total: response.total
    };

    this.cache.set(cacheKey, { data: result, timestamp: Date.now() });

    return result;
 }

  async searchProducts(query: string, options?: IFilterOptions): Promise<{ products: IProduct[]; total: number }> {
    const cacheKey = this.generateCacheKey('searchProducts', { query, options });
    const cached = this.cache.get(cacheKey);

    if (cached && this.isCacheValid(cached.timestamp)) {
      return cached.data;
    }

    const response = await this.productApi.searchProducts(query, options);
    const result = {
      products: response.data,
      total: response.total
    };

    this.cache.set(cacheKey, { data: result, timestamp: Date.now() });

    return result;
 }
}

export default ProductService;