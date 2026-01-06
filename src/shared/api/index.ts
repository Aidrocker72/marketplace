// Главный файл для инициализации API слоя

import HttpClient from './http-client';
import CategoryApi from './category-api';

// Создаем HTTP клиент
const httpClient = new HttpClient();

// Создаем API экземпляры
const categoryApi = new CategoryApi(httpClient);

// Экспортируем API экземпляры
export { httpClient, categoryApi };

// Экспортируем классы для DI при необходимости
export { HttpClient, CategoryApi };
