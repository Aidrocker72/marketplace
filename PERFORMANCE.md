# Производительность и оптимизация в проекте Marketplace

## Общая информация

Проект разработан с учетом принципов оптимизации производительности на всех уровнях архитектуры. Благодаря использованию Feature-Sliced Architecture и современных подходов React, приложение обеспечивает высокую производительность и отзывчивость.

## Архитектурные оптимизации

### 1. Lazy Loading

#### Описание

Загрузка компонентов по требованию для уменьшения начального размера бандла.

#### Реализация

```tsx
// В маршрутах
import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

const MainPage = lazy(() => import('@pages/main/ui'));
const ProductPage = lazy(() => import('@pages/product/ui'));

function AppRouter() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/product/:id" element={<ProductPage />} />
      </Routes>
    </Suspense>
  );
}
```

#### Преимущества

- Уменьшение времени начальной загрузки
- Экономия трафика
- Улучшение пользовательского опыта

### 2. Кэширование данных

#### Описание

Реализовано кэширование на уровне сервисов для уменьшения количества сетевых запросов.

#### Реализация

```ts
class ProductService implements IProductService {
  private cache: Map<string, { data: any; timestamp: number }>;
  private readonly cacheTTL = 5 * 60 * 1000; // 5 минут

  constructor(private productApi: ProductApi) {
    this.cache = new Map();
  }

  private isCacheValid(timestamp: number): boolean {
    return Date.now() - timestamp < this.cacheTTL;
  }

  private generateCacheKey(method: string, params?: any): string {
    return `${method}_${JSON.stringify(params || {})}`;
  }

  async getAllProducts(
    options?: IFilterOptions
  ): Promise<{ products: IProduct[]; total: number }> {
    const cacheKey = this.generateCacheKey('getAllProducts', options);
    const cached = this.cache.get(cacheKey);

    if (cached && this.isCacheValid(cached.timestamp)) {
      return cached.data;
    }

    const response = await this.productApi.getAllProducts(options);
    const result = {
      products: response.products,
      total: response.total,
    };

    this.cache.set(cacheKey, { data: result, timestamp: Date.now() });

    return result;
  }
}
```

#### Преимущества

- Уменьшение количества сетевых запросов
- Более быстрая загрузка данных
- Экономия трафика пользователя

## UI оптимизации

### 1. Memoization

#### Описание

Использование `React.memo`, `useMemo` и `useCallback` для предотвращения ненужных перерендеров.

#### Реализация

```tsx
// Карточка продукта
const ProductCard = React.memo(({ product, onAddToCart, onToggleFavorite }) => {
  const handleAddToCart = useCallback(() => {
    onAddToCart(product);
  }, [product, onAddToCart]);

  const productPrice = useMemo(() => {
    return `$${product.price.toFixed(2)}`;
  }, [product.price]);

  return (
    <Card>
      <CardMedia src={product.image} alt={product.title} />
      <CardContent>
        <h3>{product.title}</h3>
        <div>{productPrice}</div>
        <Button onClick={handleAddToCart}>В корзину</Button>
      </CardContent>
    </Card>
  );
});
```

#### Преимущества

- Уменьшение количества перерендеров
- Улучшение производительности
- Экономия ресурсов устройства

### 2. Virtual Scrolling

#### Описание

Для больших списков продуктов рекомендуется использовать виртуальный скроллинг.

#### Реализация (рекомендация)

```tsx
// Использование react-window или react-virtualized
import { FixedSizeGrid } from 'react-window';

const ProductGrid = ({ products }) => {
  const gridItem = useCallback(
    ({ columnIndex, rowIndex, style }) => {
      const product = products[rowIndex * columns + columnIndex];
      return (
        <div style={style}>
          <ProductCard product={product} />
        </div>
      );
    },
    [products]
  );

  return (
    <FixedSizeGrid
      columnCount={columns}
      columnWidth={250}
      height={600}
      rowCount={Math.ceil(products.length / columns)}
      rowHeight={300}
      width={800}
    >
      {gridItem}
    </FixedSizeGrid>
  );
};
```

## Оптимизация изображений

### 1.\_lazy loading изображений

#### Описание

Загрузка изображений по мере необходимости.

#### Реализация

```tsx
// В компонентах изображений
const LazyImage = ({ src, alt, ...props }) => {
  return <img src={src} alt={alt} loading="lazy" {...props} />;
};

// Или использование Intersection Observer
const LazyImage = ({ src, alt }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const imageRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setIsLoaded(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <img
      ref={imageRef}
      src={isLoaded ? src : placeholderImage}
      alt={alt}
      loading="lazy"
    />
  );
};
```

### 2. Оптимизация форматов изображений

#### Рекомендации

- Использование WebP формата при поддержке
- Оптимизация размеров изображений
- Использование CDN для раздачи статики

## Оптимизация HTTP

### 1. Эффективное кэширование

#### Описание

Использование HTTP заголовков для кэширования.

#### Реализация (на сервере)

```
Cache-Control: public, max-age=3600
ETag: "version-hash"
```

### 2. Compression

#### Описание

Сжатие ответов сервера.

#### Реализация (на сервере)

```
Content-Encoding: gzip
```

## Оптимизация состояния

### 1. Эффективное использование Zustand

#### Описание

Оптимизация подписок на состояние.

#### Реализация

```ts
// Использование селекторов для минимального перерендеринга
const useCartItems = () => useCartStore(state => state.items);
const useCartTotal = () => useCartStore(state => state.getTotalPrice());

// Или использование конкретных селекторов
const useCartSelector = <T>(selector: (state: CartState) => T) =>
  useCartStore(selector);
```

### 2. Избегание лишних вычислений

#### Описание

Вычисление значений только при необходимости.

#### Реализация

```ts
// В сервисах
class CartService {
  private _totalPrice: number | null = null;
  private _totalItems: number | null = null;

  getTotalPrice(): number {
    if (this._totalPrice === null) {
      this._totalPrice = this.calculateTotalPrice();
    }
    return this._totalPrice;
  }

  private calculateTotalPrice(): number {
    return this.items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  }

  // Сброс кэша при изменении
  addItem(product: IProduct, quantity: number = 1): void {
    // ...
    this._totalPrice = null; // Сброс кэша
    this._totalItems = null;
  }
}
```

## Производительность в компонентах

### 1. Избегание лишних вычислений в рендере

#### Плохо

```tsx
// Плохо - вычисления на каждый рендер
const ProductList = ({ products }) => {
  const expensiveCalculation = products.map(p => heavyComputation(p)); // На каждый рендер!

  return (
    <div>
      {expensiveCalculation.map(item => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
};
```

#### Хорошо

```tsx
// Хорошо - вычисления только при изменении зависимостей
const ProductList = ({ products }) => {
  const expensiveCalculation = useMemo(
    () => products.map(p => heavyComputation(p)),
    [products] // Пересчет только при изменении products
  );

  return (
    <div>
      {expensiveCalculation.map(item => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
};
```

### 2. Правильное использование ключей

#### Описание

Корректное использование `key` для списков.

#### Реализация

```tsx
// Правильно - использование уникального ID
{
  products.map(product => <ProductCard key={product.id} product={product} />);
}

// Плохо - использование индекса
{
  products.map((product, index) => (
    <ProductCard key={index} product={product} /> // Может вызвать проблемы при изменении порядка
  ));
}
```

## Мониторинг производительности

### 1. Время загрузки

#### Метрики

- FCP (First Contentful Paint)
- LCP (Largest Contentful Paint)
- FID (First Input Delay)
- CLS (Cumulative Layout Shift)

#### Реализация

```ts
// Использование Web Vitals
import { getFCP, getLCP, getFID, getCLS } from 'web-vitals';

getFCP(console.log);
getLCP(console.log);
getFID(console.log);
getCLS(console.log);
```

### 2. Профилирование

#### Инструменты

- React DevTools Profiler
- Chrome DevTools Performance
- Lighthouse

## Оптимизация сборки

### 1. Tree Shaking

#### Описание

Удаление неиспользуемого кода при сборке.

#### Реализация (в конфигурации)

```js
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-router': ['react-router-dom'],
          'vendor-zustand': ['zustand'],
        },
      },
    },
  },
});
```

### 2. Code Splitting

#### Описание

Разделение кода на отдельные чанки.

#### Реализация

```tsx
// Динамический импорт для отдельных фич
const ProductFilters = lazy(() => import('@feature/product-filters/ui'));
const CartSidebar = lazy(() => import('@widget/cart-sidebar/ui'));
```

## Рекомендации по производительности

### 1. Измеряйте перед оптимизацией

- Используйте профилировщики
- Определяйте узкие места
- Тестируйте на реальных устройствах

### 2. Оптимизируйте постепенно

- Начинайте с самых заметных проблем
- Тестируйте изменения
- Измеряйте результат

### 3. Не оптимизируйте преждевременно

- Сосредоточьтесь на пользовательском опыте
- Оптимизируйте только доказанные узкие места
- Поддерживайте читаемость кода

## Метрики производительности

### Целевые значения

- FCP < 1.8s
- LCP < 2.5s
- FID < 100ms
- CLS < 0.1
- TTFB < 0.6s

### Мониторинг

- Регулярное тестирование на разных устройствах
- Использование PageSpeed Insights
- Мониторинг в продакшене
