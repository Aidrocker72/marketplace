// Главный файл для инициализации API слоя

import HttpClient from './http-client';
import ProductApi from './product-api';
import CategoryApi from './category-api';
import { APP_CONFIG } from '@app/config/app-config';

// Создаем HTTP клиент
const httpClient = new HttpClient();

// Создаем API экземпляры
const productApi = new ProductApi(httpClient);
const categoryApi = new CategoryApi(httpClient);

// Экспортируем API экземпляры
export {
  httpClient,
  productApi,
  categoryApi
};

// Экспортируем классы для DI при необходимости
export {
  HttpClient,
  ProductApi,
  CategoryApi
};