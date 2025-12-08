# Примеры использования компонентов

## UI Компоненты

### Button

```tsx
import { Button } from '@shared/ui';

// Простая кнопка
<Button onClick={() => console.log('Clicked')}>Нажми меня</Button>

// Кнопка с вариантом
<Button variant="primary" size="large">Primary Button</Button>

// Загружающаяся кнопка
<Button isLoading={true}>Загрузка...</Button>

// Кнопка на всю ширину
<Button fullWidth>Full Width Button</Button>
```

### Input

```tsx
import { Input } from '@shared/ui';

// Простой инпут
<Input placeholder="Введите текст" />

// Инпут с лейблом
<Input label="Имя" placeholder="Введите ваше имя" />

// Инпут с ошибкой
<Input error="Поле обязательно для заполнения" />

// Инпут с иконкой
<Input
  startAdornment={<SearchIcon />}
  placeholder="Поиск"
/>
```

### Card

```tsx
import { Card, CardHeader, CardMedia, CardContent, CardActions } from '@shared/ui';

<Card>
  <CardMedia
    src="/path/to/image.jpg"
    alt="Название изображения"
  />
  <CardHeader
    title="Заголовок карточки"
    subtitle="Подзаголовок"
  />
  <CardContent>
    Содержимое карточки
  </CardContent>
  <CardActions>
    <Button>Действие</Button>
  </CardActions>
</Card>
```

### Badge

```tsx
import { Badge } from '@shared/ui';

// Простой бейдж
<Badge>5</Badge>

// Бейдж с вариантом
<Badge variant="danger">Ошибка</Badge>

// Точечный бейдж
<Badge dot={true}>Текст</Badge>
```

### Loader

```tsx
import { Loader } from '@shared/ui';

// Простой лоадер
<Loader />

// Лоадер с размером
<Loader size="large" />

// Лоадер с вариантом
<Loader variant="dots" />

// Лоадер с контентом
<Loader loading={isLoading}>
  <div>Контент, который будет показан после загрузки</div>
</Loader>
```

## Хуки

### useProducts

```tsx
import { useProducts } from '@shared/hooks';

const ProductList = () => {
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
    refetch
  } = useProducts({
    initialFilters: { category: 'electronics' },
    initialPage: 1,
    initialLimit: 12
 });

  if (loading) return <Loader />;

  if (error) return <div>Ошибка: {error}</div>;

  return (
    <div>
      {products.map(product => (
        <div key={product.id}>{product.title}</div>
      ))}
    </div>
  );
};
```

### useCart

```tsx
import { useCart } from '@shared/hooks';

const CartComponent = () => {
  const {
    items,
    totalItems,
    totalPrice,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    isInCart,
    getItemQuantity
  } = useCart();

  const handleAddToCart = (product: IProduct) => {
    addItem(product, 1);
  };

  return (
    <div>
      <p>Всего товаров: {totalItems}</p>
      <p>Общая стоимость: ${totalPrice}</p>
      {items.map(item => (
        <div key={item.product.id}>
          <span>{item.product.title}</span>
          <span>Количество: {item.quantity}</span>
          <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>
            +
          </button>
          <button onClick={() => removeItem(item.product.id)}>
            Удалить
          </button>
        </div>
      ))}
    </div>
  );
};
```

### useFavorites

```tsx
import { useFavorites } from '@shared/hooks';

const FavoritesComponent = () => {
  const {
    favoriteIds,
    isFavorite,
    toggleFavorite,
    addFavorite,
    removeFavorite,
    getFavorites
  } = useFavorites();

  const handleToggleFavorite = (product: IProduct) => {
    toggleFavorite(product);
  };

  return (
    <div>
      {favoriteIds.map(productId => (
        <div key={productId}>
          {/* Отображение избранного продукта */}
        </div>
      ))}
    </div>
  );
};
```

## Сервисы

### ProductService

```tsx
import { productService } from '@shared/lib/services';

// Получить все продукты
const { products, total } = await productService.getAllProducts({
  category: 'electronics',
  minPrice: 100,
  maxPrice: 500,
  sortBy: 'price',
  sortOrder: 'asc'
});

// Получить продукт по ID
const product = await productService.getProductById('1');

// Поиск продуктов
const { products, total } = await productService.searchProducts('iPhone', {
  limit: 10
});
```

### CategoryService

```tsx
import { categoryService } from '@shared/lib/services';

// Получить все категории
const categories = await categoryService.getAllCategories();

// Получить категорию по ID
const category = await categoryService.getCategoryById('1');
```

## Страницы

### MainPage

```tsx
import { MainPage } from '@pages/main';

// Используется в маршрутах
<Route path="/" element={<MainPage />} />
```

### ProductPage

```tsx
import { ProductPage } from '@pages/product';

// Используется в маршрутах
<Route path="/product/:id" element={<ProductPage />} />
```

## Состояние приложения

### Использование глобального состояния

```tsx
import { useAppStore } from '@app/store';

const AppHeader = () => {
  const { categories, isLoading, error, setCategories } = useAppStore();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categories = await categoryService.getAllCategories();
        setCategories(categories);
      } catch (err) {
        console.error('Error fetching categories:', err);
      }
    };

    fetchCategories();
  }, []);

  return (
    <header>
      {/* Отображение категорий */}
    </header>
  );
};
```

## Конфигурация

### Использование конфигурации приложения

```tsx
import { APP_CONFIG, APP_CONSTANTS } from '@app/config/app-config';

// Использование конфигурации
const apiUrl = APP_CONFIG.apiUrl;
const defaultPageSize = APP_CONFIG.defaultPageSize;

// Использование констант
const cartStorageKey = APP_CONSTANTS.STORAGE_KEYS.CART;
const events = APP_CONSTANTS.EVENTS;