# Документация по сервисам

## Общая информация

Все сервисы находятся в директории `src/shared/lib/services.ts` и соответствующих файлах в `src/entity/`, `src/process/`. Сервисы реализуют бизнес-логику и обеспечивают взаимодействие между компонентами и API.

## ProductService

### Описание

Сервис для работы с продуктами - получение, фильтрация, поиск и кэширование.

### Использование

```tsx
import { productService } from '@shared/lib/services';

// Получить все продукты с фильтрацией
const { products, total } = await productService.getAllProducts({
  category: 'electronics',
  minPrice: 100,
  maxPrice: 500,
  sortBy: 'price',
  sortOrder: 'asc',
  page: 1,
  limit: 12,
});

// Получить продукт по ID
const product = await productService.getProductById('1');

// Получить продукты по категории
const { products, total } = await productService.getProductsByCategory(
  'electronics',
  {
    minRating: 4,
    sortBy: 'rating',
  }
);

// Поиск продуктов
const { products, total } = await productService.searchProducts('iPhone', {
  limit: 10,
});
```

### Методы

- `getAllProducts(options?: IFilterOptions)`: Promise<{ products: IProduct[]; total: number }> - получить все продукты с фильтрацией
- `getProductById(id: string)`: Promise<IProduct> - получить продукт по ID
- `getProductsByCategory(categoryId: string, options?: IFilterOptions)`: Promise<{ products: IProduct[]; total: number }> - получить продукты по категории
- `searchProducts(query: string, options?: IFilterOptions)`: Promise<{ products: IProduct[]; total: number }> - поиск продуктов

## CategoryService

### Описание

Сервис для работы с категориями - получение списка и отдельной категории.

### Использование

```tsx
import { categoryService } from '@shared/lib/services';

// Получить все категории
const categories = await categoryService.getAllCategories();

// Получить категорию по ID
const category = await categoryService.getCategoryById('1');
```

### Методы

- `getAllCategories()`: Promise<ICategory[]> - получить все категории
- `getCategoryById(id: string)`: Promise<ICategory> - получить категорию по ID

## CartService

### Описание

Сервис для работы с корзиной - добавление, удаление, изменение количества товаров. Использует Zustand для хранения состояния.

### Использование

```tsx
import { cartService } from '@shared/lib/services';

// Добавить товар в корзину
cartService.addToCart(product, 2);

// Удалить товар из корзины
cartService.removeFromCart('productId');

// Изменить количество товара
cartService.updateQuantity('productId', 3);

// Получить элементы корзины
const items = cartService.getCartItems();

// Получить общее количество товаров
const totalItems = cartService.getTotalItems();

// Получить общую цену
const totalPrice = cartService.getTotalPrice();

// Очистить корзину
cartService.clearCart();
```

### Методы

- `getCartItems()`: ICartItem[] - получить элементы корзины
- `addToCart(product: IProduct, quantity?: number)`: void - добавить в корзину
- `removeFromCart(productId: string)`: void - удалить из корзины
- `updateQuantity(productId: string, quantity: number)`: void - изменить количество
- `clearCart()`: void - очистить корзину
- `getTotalItems()`: number - получить общее количество товаров
- `getTotalPrice()`: number - получить общую цену

## FavoritesService

### Описание

Сервис для работы с избранными товарами - добавление, удаление, проверка. Использует Zustand для хранения состояния.

### Использование

```tsx
import { favoritesService } from '@shared/lib/services';

// Добавить товар в избранное
favoritesService.toggleFavorite(product);

// Проверить, является ли товар избранным
const isFavorite = favoritesService.isFavorite('productId');

// Удалить товар из избранного
favoritesService.removeFavorite('productId');

// Получить ID избранных товаров
const favoriteIds = favoritesService.getFavorites();
```

### Методы

- `getFavorites()`: IProduct[] - получить избранные продукты
- `toggleFavorite(product: IProduct)`: void - добавить/удалить из избранного
- `isFavorite(productId: string)`: boolean - проверить, является ли товар избранным
- `removeFavorite(productId: string)`: void - удалить избранного

## HttpClient

### Описание

Базовый HTTP клиент с обработкой ошибок и кастомными заголовками.

### Использование

```tsx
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

## Паттерны использования

### Dependency Injection

Сервисы внедряются через конструкторы классов:

```tsx
class ProductService implements IProductService {
  constructor(private productApi: ProductApi) {}
}
```

### Кэширование

Сервисы реализуют кэширование для улучшения производительности:

```tsx
class ProductService implements IProductService {
  private cache: Map<string, { data: any; timestamp: number }>;

  private isCacheValid(timestamp: number): boolean {
    return Date.now() - timestamp < CACHE_CONFIG.PRODUCT_CACHE_TTL;
  }
}
```
