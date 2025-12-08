import { IHttpClient } from '@shared/lib/types';
import { ERROR_MESSAGES } from '@shared/lib/constants';
import { APP_CONFIG } from '@app/config/app-config';

class HttpClient implements IHttpClient {
  private baseUrl: string;
  private defaultHeaders: HeadersInit;

  constructor(baseUrl?: string, defaultHeaders: HeadersInit = {}) {
    this.baseUrl = baseUrl || APP_CONFIG.apiUrl;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      ...defaultHeaders
    };
  }

  async get<T>(url: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${this.baseUrl}${url}`, {
      method: 'GET',
      headers: {
        ...this.defaultHeaders,
        ...options?.headers
      },
      ...options
    });

    return this.handleResponse<T>(response);
  }

  async post<T>(url: string, data?: any, options?: RequestInit): Promise<T> {
    const response = await fetch(`${this.baseUrl}${url}`, {
      method: 'POST',
      headers: {
        ...this.defaultHeaders,
        ...options?.headers
      },
      body: data ? JSON.stringify(data) : undefined,
      ...options
    });

    return this.handleResponse<T>(response);
  }

  async put<T>(url: string, data?: any, options?: RequestInit): Promise<T> {
    const response = await fetch(`${this.baseUrl}${url}`, {
      method: 'PUT',
      headers: {
        ...this.defaultHeaders,
        ...options?.headers
      },
      body: data ? JSON.stringify(data) : undefined,
      ...options
    });

    return this.handleResponse<T>(response);
  }

  async delete<T>(url: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${this.baseUrl}${url}`, {
      method: 'DELETE',
      headers: {
        ...this.defaultHeaders,
        ...options?.headers
      },
      ...options
    });

    return this.handleResponse<T>(response);
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || ERROR_MESSAGES.NETWORK_ERROR);
    }

    // Для ответов с пустым телом (например, DELETE запросы)
    if (response.status === 204) {
      return undefined as T;
    }

    return response.json();
  }
}

export default HttpClient;