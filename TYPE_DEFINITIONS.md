# Определения типов и интерфейсов проекта Marketplace

## Общая информация

Этот документ описывает все основные типы и интерфейсы, используемые в проекте Marketplace. Все типы строго типизированы с использованием TypeScript и следуют принципам type safety.

## Структура типов

### 1. Бизнес-сущности (Entity Types)

#### IProduct

```ts
/**
 * Основной интерфейс продукта
 * @property {string} id - Уникальный идентификатор продукта
 * @property {string} title - Название продукта
 * @property {string} description - Описание продукта
 * @property {number} price - Цена продукта
 * @property {string} category - Категория продукта
 * @property {string} image - URL изображения продукта
 * @property {Object} rating - Рейтинг продукта
 * @property {number} rating.rate - Средний рейтинг
 * @property {number} rating.count - Количество оценок
 * @property {number} [discountPercentage] - Процент скидки (опционально)
 * @property {number} [stock] - Количество на складе (опционально)
 * @property {string} [brand] - Бренд (опционально)
 * @property {string} [thumbnail] - URL миниатюры (опционально)
 * @property {string[]} [images] - Дополнительные изображения (опционально)
 */
interface IProduct {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
  discountPercentage?: number;
  stock?: number;
  brand?: string;
  thumbnail?: string;
  images?: string[];
}
```

#### ICategory

```ts
/**
 * Интерфейс категории
 * @property {string} id - Уникальный идентификатор категории
 * @property {string} name - Название категории
 * @property {string} [description] - Описание категории (опционально)
 * @property {string} [image] - URL изображения категории (опционально)
 * @property {number} [productCount] - Количество продуктов в категории (опционально)
 */
interface ICategory {
  id: string;
  name: string;
  description?: string;
  image?: string;
  productCount?: number;
}
```

#### IUser

```ts
/**
 * Интерфейс пользователя
 * @property {string} id - Уникальный идентификатор пользователя
 * @property {string} name - Имя пользователя
 * @property {string} email - Email пользователя
 * @property {string} [avatar] - URL аватара (опционально)
 * @property {'user' | 'admin' | 'seller'} [role] - Роль пользователя (опционально)
 */
interface IUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role?: 'user' | 'admin' | 'seller';
}
```

### 2. Структуры корзины и заказов

#### ICartItem

```ts
/**
 * Интерфейс элемента корзины
 * @property {IProduct} product - Продукт
 * @property {number} quantity - Количество
 */
interface ICartItem {
  product: IProduct;
  quantity: number;
}
```

#### IOrder

```ts
/**
 * Интерфейс заказа
 * @property {string} id - Уникальный идентификатор заказа
 * @property {string} userId - ID пользователя
 * @property {ICartItem[]} items - Элементы заказа
 * @property {number} total - Общая сумма
 * @property {'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'} status - Статус заказа
 * @property {string} createdAt - Дата создания
 * @property {string} updatedAt - Дата обновления
 */
interface IOrder {
  id: string;
  userId: string;
  items: ICartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}
```

### 3. Структуры отзывов

#### IReview

```ts
/**
 * Интерфейс отзыва
 * @property {string} id - Уникальный идентификатор отзыва
 * @property {string} productId - ID продукта
 * @property {string} userId - ID пользователя
 * @property {string} userName - Имя пользователя
 * @property {number} rating - Оценка (1-5)
 * @property {string} comment - Комментарий
 * @property {string} createdAt - Дата создания
 */
interface IReview {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}
```

### 4. Структуры фильтрации и поиска

#### IFilterOptions

```ts
/**
 * Интерфейс опций фильтрации
 * @property {string} [category] - Фильтр по категории
 * @property {number} [minPrice] - Минимальная цена
 * @property {number} [maxPrice] - Максимальная цена
 * @property {number} [minRating] - Минимальный рейтинг
 * @property {'price' | 'rating' | 'name' | 'date'} [sortBy] - Сортировка
 * @property {'asc' | 'desc'} [sortOrder] - Порядок сортировки
 * @property {number} [limit] - Количество элементов
 * @property {number} [page] - Номер страницы
 * @property {string} [q] - Поисковый запрос
 */
interface IFilterOptions {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  sortBy?: 'price' | 'rating' | 'name' | 'date';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  page?: number;
  q?: string;
}
```

#### IPagination

```ts
/**
 * Интерфейс пагинации
 * @property {number} page - Текущая страница
 * @property {number} limit - Количество элементов на странице
 * @property {number} total - Общее количество
 * @property {number} totalPages - Общее количество страниц
 */
interface IPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
```

### 5. Структуры API ответов

#### IApiResponse<T>

```ts
/**
 * Общий интерфейс ответа API
 * @template T - Тип данных в ответе
 * @property {T} data - Данные ответа
 * @property {IPagination} [pagination] - Пагинация (опционально)
 * @property {boolean} success - Успешность запроса
 * @property {string} [message] - Сообщение (опционально)
 */
interface IApiResponse<T> {
  data: T;
  pagination?: IPagination;
  success: boolean;
  message?: string;
}
```

### 6. DTO (Data Transfer Objects)

#### IProductListResponse

```ts
/**
 * DTO для ответа списка продуктов
 * @property {IProduct[]} products - Массив продуктов
 * @property {number} total - Общее количество
 * @property {number} skip - Количество пропущенных элементов
 * @property {number} limit - Ограничение на количество элементов
 */
interface IProductListResponse {
  products: IProduct[];
  total: number;
  skip: number;
  limit: number;
}
```

#### ICategoryListResponse

```ts
/**
 * DTO для ответа списка категорий
 * @property {ICategory[]} categories - Массив категорий
 */
interface ICategoryListResponse {
  categories: ICategory[];
}
```

#### ISearchResponse

```ts
/**
 * DTO для ответа поиска
 * @property {IProduct[]} data - Результаты поиска
 * @property {number} total - Общее количество
 * @property {number} skip - Количество пропущенных элементов
 * @property {number} limit - Ограничение на количество элементов
 */
interface ISearchResponse {
  data: IProduct[];
  total: number;
  skip: number;
  limit: number;
}
```

### 7. Интерфейсы сервисов

#### IProductService

```ts
/**
 * Интерфейс сервиса продуктов
 */
interface IProductService {
  /**
   * Получить все продукты с фильтрацией
   * @param {IFilterOptions} [options] - Опции фильтрации
   * @returns {Promise<{ products: IProduct[]; total: number }>} - Продукты и общее количество
   */
  getAllProducts(
    options?: IFilterOptions
  ): Promise<{ products: IProduct[]; total: number }>;

  /**
   * Получить продукт по ID
   * @param {string} id - ID продукта
   * @returns {Promise<IProduct>} - Продукт
   */
  getProductById(id: string): Promise<IProduct>;

  /**
   * Получить продукты по категории
   * @param {string} categoryId - ID категории
   * @param {IFilterOptions} [options] - Опции фильтрации
   * @returns {Promise<{ products: IProduct[]; total: number }>} - Продукты и общее количество
   */
  getProductsByCategory(
    categoryId: string,
    options?: IFilterOptions
  ): Promise<{ products: IProduct[]; total: number }>;

  /**
   * Поиск продуктов
   * @param {string} query - Поисковый запрос
   * @param {IFilterOptions} [options] - Опции фильтрации
   * @returns {Promise<{ products: IProduct[]; total: number }>} - Продукты и общее количество
   */
  searchProducts(
    query: string,
    options?: IFilterOptions
  ): Promise<{ products: IProduct[]; total: number }>;
}
```

#### ICartService

```ts
/**
 * Интерфейс сервиса корзины
 */
interface ICartService {
  /**
   * Получить элементы корзины
   * @returns {ICartItem[]} - Элементы корзины
   */
  getCartItems(): ICartItem[];

  /**
   * Добавить в корзину
   * @param {IProduct} product - Продукт
   * @param {number} [quantity] - Количество
   */
  addToCart(product: IProduct, quantity?: number): void;

  /**
   * Удалить из корзины
   * @param {string} productId - ID продукта
   */
  removeFromCart(productId: string): void;

  /**
   * Обновить количество
   * @param {string} productId - ID продукта
   * @param {number} quantity - Количество
   */
  updateQuantity(productId: string, quantity: number): void;

  /**
   * Очистить корзину
   */
  clearCart(): void;

  /**
   * Получить общее количество элементов
   * @returns {number} - Общее количество элементов
   */
  getTotalItems(): number;

  /**
   * Получить общую цену
   * @returns {number} - Общая цена
   */
  getTotalPrice(): number;
}
```

#### IFavoriteService

```ts
/**
 * Интерфейс сервиса избранного
 */
interface IFavoriteService {
  /**
   * Получить избранные продукты
   * @returns {IProduct[]} - Избранные продукты
   */
  getFavorites(): IProduct[];

  /**
   * Добавить/удалить из избранного
   * @param {IProduct} product - Продукт
   */
  toggleFavorite(product: IProduct): void;

  /**
   * Проверить, является ли продукт избранным
   * @param {string} productId - ID продукта
   * @returns {boolean} - Является ли продукт избранным
   */
  isFavorite(productId: string): boolean;

  /**
   * Удалить из избранного
   * @param {string} productId - ID продукта
   */
  removeFavorite(productId: string): void;
}
```

### 8. Интерфейсы HTTP клиента

#### IHttpClient

```ts
/**
 * Интерфейс HTTP клиента
 */
interface IHttpClient {
  /**
   * GET запрос
   * @template T - Тип возвращаемых данных
   * @param {string} url - URL запроса
   * @param {RequestInit} [options] - Опции запроса
   * @returns {Promise<T>} - Ответ
   */
  get<T>(url: string, options?: RequestInit): Promise<T>;

  /**
   * POST запрос
   * @template T - Тип возвращаемых данных
   * @param {string} url - URL запроса
   * @param {*} [data] - Данные для отправки
   * @param {RequestInit} [options] - Опции запроса
   * @returns {Promise<T>} - Ответ
   */
  post<T>(url: string, data?: any, options?: RequestInit): Promise<T>;

  /**
   * PUT запрос
   * @template T - Тип возвращаемых данных
   * @param {string} url - URL запроса
   * @param {*} [data] - Данные для отправки
   * @param {RequestInit} [options] - Опции запроса
   * @returns {Promise<T>} - Ответ
   */
  put<T>(url: string, data?: any, options?: RequestInit): Promise<T>;

  /**
   * DELETE запрос
   * @template T - Тип возвращаемых данных
   * @param {string} url - URL запроса
   * @param {RequestInit} [options] - Опции запроса
   * @returns {Promise<T>} - Ответ
   */
  delete<T>(url: string, options?: RequestInit): Promise<T>;
}
```

### 9. Типы для конфигурации

#### IAppConfig

```ts
/**
 * Интерфейс конфигурации приложения
 * @property {string} apiUrl - URL API
 * @property {number} defaultPageSize - Размер страницы по умолчанию
 */
interface IAppConfig {
  apiUrl: string;
  defaultPageSize: number;
}
```

### 10. Вспомогательные типы

#### NonNullableProperties<T>

```ts
/**
 * Вспомогательный тип для преобразования всех свойств в ненулевые
 */
type NonNullableProperties<T> = {
  [K in keyof T]: NonNullable<T[K]>;
};
```

#### DeepPartial<T>

```ts
/**
 * Вспомогательный тип для глубокого Partial
 */
type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};
```

## Принципы типизации

### 1. Immutable Types

Все интерфейсы по умолчанию immutable, для изменения значений используются копии объектов.

### 2. Generic Types

Для переиспользуемых структур используются дженерики, например `IApiResponse<T>`.

### 3. Discriminated Unions

Для типов с различными состояниями используются дискриминированные объединения:

```ts
type OrderStatus =
  | 'pending'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';
```

### 4. Type Guards

Для проверки типов на этапе выполнения используются type guards:

```ts
function isProduct(obj: any): obj is IProduct {
  return (
    obj &&
    typeof obj.id === 'string' &&
    typeof obj.title === 'string' &&
    typeof obj.price === 'number'
  );
}
```

## Best Practices

### 1. Именование

- Интерфейсы начинаются с буквы I (кроме основных сущностей)
- Типы могут не начинаться с I
- Используется PascalCase

### 2. Документирование

- Все интерфейсы и свойства документируются с JSDoc
- Указываются примеры использования
- Указывается, какие свойства обязательны, а какие опциональны

### 3. Наследование

- Используется extends для наследования интерфейсов
- Избегается глубокое наследование (> 3 уровней)

### 4. Модульность

- Типы группируются по принадлежности (entity, shared, etc.)
- Используются barrel exports для удобства импорта
