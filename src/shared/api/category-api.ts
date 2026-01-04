import HttpClient from './http-client';
import { ICategory } from '@types';
import { ICategoryListResponse } from './dto';
import { API_ENDPOINTS } from '@shared/lib/constants';
import { MockApi } from './mock-api';

class CategoryApi {
  private httpClient: HttpClient;
  private mockApi: MockApi;
  private useMock: boolean = false;

  constructor(httpClient: HttpClient) {
    this.httpClient = httpClient;
    this.mockApi = new MockApi();

    // Проверяем переменную окружения для принудительного использования мок-данных
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
      this.useMock = true;
    } else {
      // Проверяем доступность API и решаем, использовать ли mock
      this.checkApiAvailability().catch(console.error);
    }
  }

  private async checkApiAvailability() {
    // Если уже установлено использование мок-данных, пропускаем проверку
    if (this.useMock) return;

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      const response = await fetch(
        `${
          import.meta.env.VITE_API_URL || 'https://fakestoreapi.com'
        }/products/categories`,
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

  async getAllCategories() {
    if (this.useMock) {
      return await this.mockApi.getAllCategories();
    }

    try {
      return await this.httpClient.get<ICategory[]>(API_ENDPOINTS.CATEGORIES);
    } catch (error) {
      console.warn('Ошибка при запросе категорий, используется mock:', error);
      this.useMock = true;
      return await this.mockApi.getAllCategories();
    }
  }

  async getCategoryById(id: string) {
    if (this.useMock) {
      return await this.mockApi.getCategoryById(id);
    }

    try {
      return await this.httpClient.get<ICategory>(
        `${API_ENDPOINTS.CATEGORIES}/${id}`
      );
    } catch (error) {
      console.warn(
        `Ошибка при запросе категории ${id}, используется mock:`,
        error
      );
      this.useMock = true;
      return await this.mockApi.getCategoryById(id);
    }
  }
}

export default CategoryApi;
