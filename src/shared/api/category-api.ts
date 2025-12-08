import HttpClient from './http-client';
import { ICategory } from '@types';
import { ICategoryListResponse } from './dto';
import { API_ENDPOINTS } from '@shared/lib/constants';

class CategoryApi {
  private httpClient: HttpClient;

  constructor(httpClient: HttpClient) {
    this.httpClient = httpClient;
 }

  async getAllCategories() {
    return this.httpClient.get<ICategoryListResponse>(API_ENDPOINTS.CATEGORIES);
  }

  async getCategoryById(id: string) {
    return this.httpClient.get<ICategory>(`${API_ENDPOINTS.CATEGORIES}/${id}`);
  }
}

export default CategoryApi;