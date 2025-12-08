# Документация по типам и интерфейсам

## IProduct
Интерфейс для продукта

```typescript
interface IProduct {
  id: string;                    // Уникальный идентификатор продукта
  title: string;                 // Название продукта
  description: string;           // Описание продукта
 price: number;                 // Цена продукта
  category: string;              // Категория продукта
  image: string;                 // URL изображения продукта
  rating: {                      // Рейтинг продукта
    rate: number;                // Средний рейтинг
    count: number;               // Количество оценок
  };
  discountPercentage?: number;   // Процент скидки (опционально)
  stock?: number;                // Количество на складе (опционально)
  brand?: string;                // Бренд (опционально)
  thumbnail?: string;            // URL миниатюры (опционально)
  images?: string[];             // Дополнительные изображения (опционально)
}
```

## ICategory
Интерфейс для категории

```typescript
interface ICategory {
  id: string;                    // Уникальный идентификатор категории
 name: string;                  // Название категории
  description?: string;          // Описание категории (опционально)
  image?: string;                // URL изображения категории (опционально)
  productCount?: number;         // Количество продуктов в категории (опционально)
}
```

## IUser
Интерфейс для пользователя

```typescript
interface IUser {
  id: string;                    // Уникальный идентификатор пользователя
  name: string;                  // Имя пользователя
  email: string;                 // Email пользователя
  avatar?: string;               // URL аватара (опционально)
  role?: 'user' | 'admin' | 'seller'; // Роль пользователя (опционально)
}
```

## ICartItem
Интерфейс для элемента корзины

```typescript
interface ICartItem {
  product: IProduct;             // Продукт
  quantity: number;              // Количество
}
```

## IOrder
Интерфейс для заказа

```typescript
interface IOrder {
  id: string;                    // Уникальный идентификатор заказа
  userId: string;                // ID пользователя
  items: ICartItem[];            // Элементы заказа
  total: number;                 // Общая сумма
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'; // Статус заказа
  createdAt: string;             // Дата создания
  updatedAt: string;             // Дата обновления
}
```

## IReview
Интерфейс для отзыва

```typescript
interface IReview {
  id: string;                    // Уникальный идентификатор отзыва
 productId: string;             // ID продукта
  userId: string;                // ID пользователя
  userName: string;              // Имя пользователя
  rating: number;                // Оценка (1-5)
  comment: string;               // Комментарий
 createdAt: string;             // Дата создания
}
```

## IFilterOptions
Интерфейс для опций фильтрации

```typescript
interface IFilterOptions {
  category?: string;             // Фильтр по категории
  minPrice?: number;             // Минимальная цена
  maxPrice?: number;             // Максимальная цена
  minRating?: number;            // Минимальный рейтинг
  sortBy?: 'price' | 'rating' | 'name' | 'date'; // Сортировка
  sortOrder?: 'asc' | 'desc';    // Порядок сортировки
  limit?: number;                // Количество элементов
  page?: number;                 // Номер страницы
 q?: string;                    // Поисковый запрос
}
```

## IPagination
Интерфейс для пагинации

```typescript
interface IPagination {
  page: number;                  // Текущая страница
  limit: number;                 // Количество элементов на странице
  total: number;                 // Общее количество
  totalPages: number;            // Общее количество страниц
}
```

## IApiResponse<T>
Интерфейс для ответа API

```typescript
interface IApiResponse<T> {
  data: T;                       // Данные ответа
  pagination?: IPagination;      // Пагинация (опционально)
  success: boolean;              // Успешность запроса
  message?: string;              // Сообщение (опционально)
}
```

## IProductService
Интерфейс для сервиса продуктов

```typescript
interface IProductService {
  getAllProducts(options?: IFilterOptions): Promise<{ products: IProduct[]; total: number }>;
  getProductById(id: string): Promise<IProduct>;
  getProductsByCategory(categoryId: string, options?: IFilterOptions): Promise<{ products: IProduct[]; total: number }>;
  searchProducts(query: string, options?: IFilterOptions): Promise<{ products: IProduct[]; total: number }>;
}
```

## ICategoryService
Интерфейс для сервиса категорий

```typescript
interface ICategoryService {
  getAllCategories(): Promise<ICategory[]>;
  getCategoryById(id: string): Promise<ICategory>;
}
```

## ICartService
Интерфейс для сервиса корзины

```typescript
interface ICartService {
  getCartItems(): ICartItem[];                // Получить элементы корзины
  addToCart(product: IProduct, quantity?: number): void; // Добавить в корзину
  removeFromCart(productId: string): void;    // Удалить из корзины
  updateQuantity(productId: string, quantity: number): void; // Обновить количество
  clearCart(): void;                          // Очистить корзину
  getTotalItems(): number;                    // Получить общее количество элементов
  getTotalPrice(): number;                    // Получить общую цену
}
```

## IFavoriteService
Интерфейс для сервиса избранного

```typescript
interface IFavoriteService {
  getFavorites(): IProduct[];                 // Получить избранные продукты
  toggleFavorite(product: IProduct): void;    // Добавить/удалить из избранного
 isFavorite(productId: string): boolean;     // Проверить, является ли продукт избранным
 removeFavorite(productId: string): void;    // Удалить из избранного
}
```

## IReviewService
Интерфейс для сервиса отзывов

```typescript
interface IReviewService {
  getReviewsByProduct(productId: string): Promise<IReview[]>; // Получить отзывы по продукту
  addReview(review: Omit<IReview, 'id' | 'createdAt'>): Promise<IReview>; // Добавить отзыв
  deleteReview(reviewId: string): Promise<void>; // Удалить отзыв
}
```

## IHttpClient
Интерфейс для HTTP клиента

```typescript
interface IHttpClient {
  get<T>(url: string, options?: RequestInit): Promise<T>;    // GET запрос
  post<T>(url: string, data?: any, options?: RequestInit): Promise<T>; // POST запрос
  put<T>(url: string, data?: any, options?: RequestInit): Promise<T>;  // PUT запрос
 delete<T>(url: string, options?: RequestInit): Promise<T>; // DELETE запрос
}
```

## IAppConfig
Интерфейс для конфигурации приложения

```typescript
interface IAppConfig {
  apiUrl: string;                // URL API
  defaultPageSize: number;       // Размер страницы по умолчанию
}