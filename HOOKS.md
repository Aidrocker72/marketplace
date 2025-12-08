# Документация по кастомным хукам

## Общая информация

Все кастомные хуки находятся в директории `src/shared/hooks/`. Хуки разделены на бизнес-логику (работа с данными) и UI-уровень (работа с интерфейсом).

## useProducts

### Описание

Хук для работы с продуктами - получения, фильтрации, поиска и т.д.

### Использование

```tsx
import { useProducts } from '@shared/hooks';

const {
  products,
  loading,
  error,
  total,
  page,
  limit,
  filters,
  fetchProducts,
  updateFilters,
  updatePage,
  refetch,
} = useProducts({
  initialFilters: { category: 'electronics' },
  initialPage: 1,
  initialLimit: 12,
});
```

### Возвращаемые значения

- `products`: IProduct[] - массив продуктов
- `loading`: boolean - состояние загрузки
- `error`: string | null - текст ошибки
- `total`: number - общее количество продуктов
- `page`: number - текущая страница
- `limit`: number - количество элементов на странице
- `filters`: IFilterOptions - текущие фильтры
- `fetchProducts`: функция - загрузка продуктов с фильтрами
- `updateFilters`: функция - обновление фильтров
- `updatePage`: функция - обновление страницы
- `refetch`: функция - перезагрузка данных

## useCart

### Описание

Хук для работы с корзиной - добавление, удаление, изменение количества товаров.

### Использование

```tsx
import { useCart } from '@shared/hooks';

const {
  items,
  totalItems,
  totalPrice,
  addItem,
  removeItem,
  updateQuantity,
  clearCart,
  isInCart,
  getItemQuantity,
} = useCart();
```

### Возвращаемые значения

- `items`: ICartItem[] - элементы корзины
- `totalItems`: number - общее количество товаров
- `totalPrice`: number - общая цена
- `addItem`: функция - добавление товара в корзину
- `removeItem`: функция - удаление товара из корзины
- `updateQuantity`: функция - изменение количества товара
- `clearCart`: функция - очистка корзины
- `isInCart`: функция - проверка, находится ли товар в корзине
- `getItemQuantity`: функция - получение количества конкретного товара

## useFavorites

### Описание

Хук для работы с избранными товарами - добавление, удаление, проверка.

### Использование

```tsx
import { useFavorites } from '@shared/hooks';

const {
  favoriteIds,
  favorites,
  isFavorite,
  toggleFavorite,
  addFavorite,
  removeFavorite,
  getFavorites,
} = useFavorites();
```

### Возвращаемые значения

- `favoriteIds`: string[] - массив ID избранных товаров
- `favorites`: IProduct[] - массив избранных продуктов (в реальном приложении)
- `isFavorite`: функция - проверка, является ли товар избранным
- `toggleFavorite`: функция - добавление/удаление из избранного
- `addFavorite`: функция - добавление в избранное
- `removeFavorite`: функция - удаление из избранного
- `getFavorites`: функция - получение ID избранных товаров

## useCategories

### Описание

Хук для работы с категориями - получение списка категорий.

### Использование

```tsx
import { useCategories } from '@shared/hooks';

const { categories, loading, error, fetchCategories, refetch } =
  useCategories();
```

### Возвращаемые значения

- `categories`: ICategory[] - массив категорий
- `loading`: boolean - состояние загрузки
- `error`: string | null - текст ошибки
- `fetchCategories`: функция - загрузка категорий
- `refetch`: функция - перезагрузка данных
