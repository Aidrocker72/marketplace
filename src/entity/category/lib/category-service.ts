import { ICategory } from '@types';
import { ICategoryService } from '@shared/lib/types';
import CategoryApi from '@shared/api/category-api';
import { CACHE_CONFIG } from '@shared/lib/constants';

class CategoryService implements ICategoryService {
  private categoryApi: CategoryApi;
  private cache: Map<string, { data: any; timestamp: number }>;

 constructor(categoryApi: CategoryApi) {
    this.categoryApi = categoryApi;
    this.cache = new Map();
 }

  private isCacheValid(timestamp: number): boolean {
    return Date.now() - timestamp < CACHE_CONFIG.CATEGORY_CACHE_TTL;
  }

  async getAllCategories(): Promise<ICategory[]> {
    const cacheKey = 'getAllCategories';
    const cached = this.cache.get(cacheKey);

    if (cached && this.isCacheValid(cached.timestamp)) {
      return cached.data;
    }

    const response = await this.categoryApi.getAllCategories();
    const categories = response.categories;

    this.cache.set(cacheKey, { data: categories, timestamp: Date.now() });

    return categories;
 }

  async getCategoryById(id: string): Promise<ICategory> {
    const cacheKey = `getCategoryById_${id}`;
    const cached = this.cache.get(cacheKey);

    if (cached && this.isCacheValid(cached.timestamp)) {
      return cached.data;
    }

    const category = await this.categoryApi.getCategoryById(id);
    this.cache.set(cacheKey, { data: category, timestamp: Date.now() });

    return category;
 }
}

export default CategoryService;