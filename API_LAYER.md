# Документация по API слою

## Общая информация

API слой находится в директории `src/shared/api/` и обеспечивает взаимодействие с внешними сервисами. Архитектура API слоя построена по принципу разделения ответственности: каждый домен (продукты, категории, пользователи и т.д.) имеет свой собственный API-класс.

## HttpClient

### Описание

Базовый HTTP клиент, обеспечивающий отправку запросов и обработку ответов. Реализует паттерн Adapter для легкой замены транспорта.

### Использование

```ts
import HttpClient from '@shared/api/http-client';

const httpClient = new HttpClient('https://api.example.com');

// GET запрос
const data = await httpClient.get('/products');

// POST запрос
const response = await httpClient.post('/products', { title: 'New Product' });

// PUT запрос
const updated = await httpClient.put('/products/1', {
  title: 'Updated Product',
});

// DELETE запрос
await httpClient.delete('/products/1');
```

### Методы

- `get<T>(url: string, options?: RequestInit)`: Promise<T> - GET запрос
- `post<T>(url: string, data?: any, options?: RequestInit)`: Promise<T> - POST запрос
- `put<T>(url: string, data?: any, options?: RequestInit)`: Promise<T> - PUT запрос
- `delete<T>(url: string, options?: RequestInit)`: Promise<T> - DELETE запрос

### Особенности

- Обработка ошибок
- Установка заголовков по умолчанию
- Проверка статуса ответа

## ProductApi

### Описание

API для работы с продуктами - получение, фильтрация, поиск.

### Использование

```ts
import { productApi } from '@shared/api';

// Получить все продукты
const products = await productApi.getAllProducts({
  category: 'electronics',
  minPrice: 100,
  maxPrice: 500,
});

// Получить продукт по ID
const product = await productApi.getProductById('1');

// Поиск продуктов
const searchResults = await productApi.searchProducts('iPhone', {
  limit: 10,
});

// Получить продукты по категории
const categoryProducts = await productApi.getProductsByCategory('electronics');
```

### Методы

- `getAllProducts(options?: IFilterOptions)`: Promise<IProductListResponse> - получить все продукты с фильтрацией
- `getProductById(id: string)`: Promise<IProduct> - получить продукт по ID
- `searchProducts(query: string, options?: IFilterOptions)`: Promise<ISearchResponse> - поиск продуктов
- `getProductsByCategory(categoryId: string, options?: IFilterOptions)`: Promise<IProductListResponse> - получить продукты по категории

## CategoryApi

### Описание

API для работы с категориями - получение списка и отдельной категории.

### Использование

```ts
import { categoryApi } from '@shared/api';

// Получить все категории
const categories = await categoryApi.getAllCategories();

// Получить категорию по ID
const category = await categoryApi.getCategoryById('1');
```

### Методы

- `getAllCategories()`: Promise<ICategoryListResponse> - получить все категории
- `getCategoryById(id: string)`: Promise<ICategory> - получить категорию по ID

## DTO (Data Transfer Objects)

### Описание

DTO используются для типизации данных, передаваемых между API и приложением.

### Основные DTO

- `IProductListResponse` - ответ при получении списка продуктов
- `ISearchResponse` - ответ при поиске продуктов
- `ICategoryListResponse` - ответ при получении списка категорий
- `IFilterRequest` - запрос фильтрации
- `ISearchRequest` - запрос поиска

### Использование

```ts
import { IProductListResponse, ISearchResponse } from '@shared/api/dto';

// Пример DTO для списка продуктов
interface IProductListResponse {
  products: IProduct[];
  total: number;
  skip: number;
  limit: number;
}

// Пример DTO для поиска
interface ISearchResponse {
  data: IProduct[];
  total: number;
  skip: number;
  limit: number;
}
```

## Конфигурация

### Описание

API слой использует конфигурацию из `src/app/config/app-config.ts` для получения базового URL и других параметров.

### Использование

```ts
import { APP_CONFIG } from '@app/config/app-config';

// HttpClient использует конфигурацию
const httpClient = new HttpClient();
```

## Обработка ошибок

### Описание

Все API методы обрабатывают ошибки и выбрасывают исключения в случае проблем с сетью или сервером.

### Использование

```ts
import { ERROR_MESSAGES } from '@shared/lib/constants';

try {
  const products = await productApi.getAllProducts();
} catch (error) {
  console.error('Error fetching products:', error.message);
  // Обработка ошибки
}
```

## Паттерны

### Dependency Injection

API классы внедряются в сервисы через конструкторы:

```ts
class ProductService {
  constructor(private productApi: ProductApi) {}
}
```

### Adapter

HttpClient реализует интерфейс IHttpClient, что позволяет легко заменить реализацию:

```ts
interface IHttpClient {
  get<T>(url: string, options?: RequestInit): Promise<T>;
  post<T>(url: string, data?: any, options?: RequestInit): Promise<T>;
  // ...
}
```
