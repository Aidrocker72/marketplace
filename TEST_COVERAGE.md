# Тестовое покрытие и метрики качества кода

## Общая информация

Этот документ описывает стратегию тестирования и метрики качества кода для проекта Marketplace. Проект разработан с учетом тестируемости на всех уровнях архитектуры.

## Стратегия тестирования

### Unit тесты

- **Цель**: тестирование бизнес-логики и логики компонентов
- **Покрытие**: 80% для бизнес-логики
- **Инструменты**: Jest, React Testing Library
- **Местоположение**: рядом с тестируемыми файлами

### Integration тесты

- **Цель**: проверка взаимодействия между модулями
- **Покрытие**: 70% для критических путей
- **Инструменты**: Jest, React Testing Library
- **Местоположение**: в директориях соответствующих фичей

### Component тесты

- **Цель**: проверка UI компонентов и пользовательских взаимодействий
- **Покрытие**: 70% для видимых компонентов
- **Инструменты**: React Testing Library
- **Местоположение**: в директориях компонентов

## Структура тестов

### Для компонентов

```
src/shared/ui/button/
├── ui.tsx
├── button.css
├── index.ts
└── ui.test.tsx
```

### Для хуков

```
src/shared/hooks/
├── use-products.ts
├── use-products.test.ts
├── use-cart.ts
└── use-cart.test.ts
```

### Для сервисов

```
src/entity/product/lib/
├── product-service.ts
└── product-service.test.ts
```

## Типы тестов

### 1. Snapshot тесты

#### Описание

Тестирование визуальной структуры компонентов.

#### Пример

```tsx
// shared/ui/button/ui.test.tsx
import { render } from '@testing-library/react';
import { Button } from './ui';

test('matches snapshot', () => {
  const { asFragment } = render(<Button>Click me</Button>);
  expect(asFragment()).toMatchSnapshot();
});
```

#### Когда использовать

- Для компонентов с фиксированной структурой
- Для проверки неизменности UI
- Не для компонентов с динамическими данными

### 2. Behavior тесты

#### Описание

Тестирование пользовательского взаимодействия.

#### Пример

```tsx
// shared/ui/button/ui.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './ui';

test('calls onClick when clicked', () => {
  const handleClick = jest.fn();
  render(<Button onClick={handleClick}>Click me</Button>);

  fireEvent.click(screen.getByText('Click me'));
  expect(handleClick).toHaveBeenCalledTimes(1);
});
```

#### Когда использовать

- Для проверки пользовательских взаимодействий
- Для проверки состояний компонентов
- Для проверки передачи пропсов

### 3. Data flow тесты

#### Описание

Тестирование передачи данных через приложение.

#### Пример

```ts
// shared/hooks/use-products.test.ts
import { renderHook, act } from '@testing-library/react';
import { useProducts } from './use-products';

jest.mock('@shared/lib/services', () => ({
  productService: {
    getAllProducts: jest.fn(),
  },
}));

test('fetches products on mount', async () => {
  const mockProducts = [{ id: '1', title: 'Test Product' }];
  (productService.getAllProducts as jest.MockedFunction<any>).mockResolvedValue(
    { products: mockProducts, total: 1 }
  );

  const { result } = renderHook(() => useProducts());

  await act(async () => {
    await new Promise(resolve => setTimeout(resolve, 0));
  });

  expect(result.current.products).toEqual(mockProducts);
});
```

#### Когда использовать

- Для проверки работы хуков
- Для проверки работы сервисов
- Для проверки передачи данных между слоями

## Покрытие кода

### Цели покрытия

#### По типам кода

- **Statements**: 80%
- **Branches**: 75%
- **Functions**: 85%
- **Lines**: 80%

#### По уровням архитектуры

- **Services**: 90%
- **Hooks**: 85%
- **Components**: 70%
- **Utils**: 95%

### Запуск покрытия

```bash
# Запуск тестов с покрытием
npm run test -- --coverage

# Запуск тестов с покрытием и открытие отчета
npm run test -- --coverage --watchAll=false
open coverage/lcov-report/index.html
```

### Игнорирование кода из покрытия

```ts
// Игнорирование определенных строк
const config =
  /* istanbul ignore next */ process.env.NODE_ENV === 'production'
    ? prodConfig
    : devConfig;

// Игнорирование функций
/* istanbul ignore next */
export const logError = (error: Error) => {
  console.error('Error:', error);
};
```

## Тестирование асинхронных операций

### Mocking API

```ts
// Мокирование API для тестов
jest.mock('@shared/api/product-api', () => ({
  ProductApi: jest.fn().mockImplementation(() => ({
    getAllProducts: jest.fn().mockResolvedValue({
      products: [{ id: '1', title: 'Test' }],
      total: 1,
    }),
  })),
}));
```

### Testing loading states

```tsx
// Тестирование состояний загрузки
test('shows loading spinner while fetching', async () => {
  const promise = Promise.resolve({ products: [], total: 0 });
  (productService.getAllProducts as jest.MockedFunction<any>).mockReturnValue(
    promise
  );

  const { getByTestId } = render(<ProductList />);

  expect(getByTestId('loader')).toBeInTheDocument();

  await act(() => promise);

  expect(getByTestId('loader')).not.toBeInTheDocument();
});
```

### Testing error states

```tsx
// Тестирование состояний ошибок
test('shows error message when fetch fails', async () => {
  (productService.getAllProducts as jest.MockedFunction<any>).mockRejectedValue(
    new Error('Network error')
  );

  const { findByText } = render(<ProductList />);

  const errorElement = await findByText(/error/i);
  expect(errorElement).toBeInTheDocument();
});
```

## Тестирование разных сценариев

### Edge cases

```ts
// Тестирование крайних случаев
test('handles empty products array', async () => {
  (productService.getAllProducts as jest.MockedFunction<any>).mockResolvedValue(
    { products: [], total: 0 }
  );

  const { result } = renderHook(() => useProducts());

  await act(async () => {
    await new Promise(resolve => setTimeout(resolve, 0));
  });

  expect(result.current.products).toEqual([]);
  expect(result.current.total).toBe(0);
});

test('handles null values gracefully', () => {
  const { result } = renderHook(() => useProducts());

  act(() => {
    result.current.updateFilters({ category: null as any });
  });

  expect(result.current.filters.category).toBeNull();
});
```

### Different user interactions

```tsx
// Тестирование разных пользовательских взаимодействий
test('adds product to cart when button clicked', async () => {
  const mockProduct = { id: '1', title: 'Test Product', price: 100 };
  const { getByText } = render(<ProductCard product={mockProduct} />);

  const addToCartButton = getByText('В корзину');
  fireEvent.click(addToCartButton);

  expect(cartService.addItem).toHaveBeenCalledWith(mockProduct, 1);
});

test('toggles favorite when heart icon clicked', async () => {
  const mockProduct = { id: '1', title: 'Test Product', price: 100 };
  const { getByRole } = render(<ProductCard product={mockProduct} />);

  const favoriteButton = getByRole('button', { name: /favorite/i });
  fireEvent.click(favoriteButton);

  expect(favoritesService.toggleFavorite).toHaveBeenCalledWith(mockProduct);
});
```

## Тестирование фильтрации и поиска

### Filter functionality

```ts
// Тестирование фильтрации
test('applies category filter', async () => {
  const { result } = renderHook(() => useProducts());

  act(() => {
    result.current.updateFilters({ category: 'electronics' });
  });

  expect(result.current.filters.category).toBe('electronics');
  expect(productService.getAllProducts).toHaveBeenCalledWith({
    category: 'electronics',
  });
});

test('applies price range filter', async () => {
  const { result } = renderHook(() => useProducts());

  act(() => {
    result.current.updateFilters({ minPrice: 100, maxPrice: 500 });
  });

  expect(result.current.filters.minPrice).toBe(100);
  expect(result.current.filters.maxPrice).toBe(500);
});
```

### Search functionality

```ts
// Тестирование поиска
test('performs search when query is entered', async () => {
  const { result } = renderHook(() => useProducts());

  act(() => {
    result.current.fetchProducts({ q: 'laptop' });
  });

  expect(productService.searchProducts).toHaveBeenCalledWith('laptop', {});
});
```

## Тестирование корзины и избранного

### Cart operations

```ts
// Тестирование операций с корзиной
test('adds item to cart', () => {
  const { result } = renderHook(() => useCart());
  const product = { id: '1', title: 'Test', price: 100 };

  act(() => {
    result.current.addItem(product, 2);
  });

  expect(result.current.totalItems).toBe(2);
  expect(result.current.totalPrice).toBe(200);
});

test('updates item quantity', () => {
  const { result } = renderHook(() => useCart());
  const product = { id: '1', title: 'Test', price: 100 };

  act(() => {
    result.current.addItem(product, 2);
    result.current.updateQuantity('1', 5);
  });

  expect(result.current.totalItems).toBe(5);
  expect(result.current.totalPrice).toBe(500);
});
```

### Favorites operations

```ts
// Тестирование операций с избранным
test('toggles favorite status', () => {
  const { result } = renderHook(() => useFavorites());
  const product = { id: '1', title: 'Test', price: 100 };

  act(() => {
    result.current.toggleFavorite(product);
  });

  expect(result.current.isFavorite('1')).toBe(true);

  act(() => {
    result.current.toggleFavorite(product);
  });

  expect(result.current.isFavorite('1')).toBe(false);
});
```

## Mocking strategies

### Service mocking

```ts
// Полное мокирование сервиса
const mockProductService = {
  getAllProducts: jest.fn(),
  getProductById: jest.fn(),
  searchProducts: jest.fn(),
} as unknown as ProductService;

// Использование мока в тесте
jest.mock('@shared/lib/services', () => ({
  productService: mockProductService,
}));
```

### Hook mocking

```ts
// Мокирование хука
jest.mock('@shared/hooks/use-products', () => ({
  useProducts: jest.fn(),
}));

// Восстановление оригинального хука
afterEach(() => {
  (useProducts as jest.MockedFunction<any>).mockRestore();
});
```

### Component mocking

```tsx
// Мокирование компонента
jest.mock('@shared/ui/button', () => ({
  Button: ({ children, ...props }: any) => (
    <button data-testid="mock-button" {...props}>
      {children}
    </button>
  ),
}));
```

## Тестирование производительности

### Render performance

```ts
// Тестирование производительности рендеринга
test('renders efficiently with large dataset', async () => {
  const largeDataset = Array.from({ length: 1000 }, (_, i) => ({
    id: i.toString(),
    title: `Product ${i}`,
    price: i * 10,
  }));

  const startTime = performance.now();
  render(<ProductList products={largeDataset} />);
  const endTime = performance.now();

  const renderTime = endTime - startTime;
  expect(renderTime).toBeLessThan(100); // Рендер за менее чем 100мс
});
```

### Memory usage

```ts
// Тестирование использования памяти (в идеальном случае)
test('does not cause memory leaks', () => {
  const initialMemory = (global as any).performance.memory?.usedJSHeapSize;

  const { unmount } = render(<ComponentUnderTest />);
  unmount();

  const finalMemory = (global as any).performance.memory?.usedJSHeapSize;
  const memoryIncrease = finalMemory - initialMemory;

  expect(memoryIncrease).toBeLessThan(10 * 1024 * 1024); // Меньше 10MB
});
```

## CI/CD интеграция

### GitHub Actions workflow

```yaml
# .github/workflows/test.yml
name: Test Suite

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run tests with coverage
        run: npm run test -- --coverage --ci --runInBand

      - name: Upload coverage to Codecov
        uses: codecov/codecov-action@v3
        with:
          token: ${{ secrets.CODECOV_TOKEN }}
          file: ./coverage/lcov.info
          flags: unittests
          name: codecov-umbrella
```

### Coverage thresholds

```json
// package.json
{
  "jest": {
    "collectCoverageFrom": [
      "src/**/*.{ts,tsx}",
      "!src/**/*.d.ts",
      "!src/index.tsx",
      "!src/main.tsx",
      "!src/app/providers/**/*"
    ],
    "coverageThreshold": {
      "global": {
        "branches": 75,
        "functions": 85,
        "lines": 80,
        "statements": 80
      }
    }
  }
}
```

## Тестирование на разных устройствах

### Responsive testing

```tsx
// Тестирование адаптивности
test('renders differently on mobile vs desktop', () => {
  // Установка мобильного размера экрана
  Object.defineProperty(window, 'innerWidth', {
    writable: true,
    configurable: true,
    value: 375,
  });

  const { container: mobileContainer } = render(<ProductList />);
  const mobileLayout = mobileContainer.querySelector('.mobile-layout');
  expect(mobileLayout).toBeInTheDocument();

  // Установка десктопного размера
  Object.defineProperty(window, 'innerWidth', {
    writable: true,
    configurable: true,
    value: 1200,
  });

  const { container: desktopContainer } = render(<ProductList />);
  const desktopLayout = desktopContainer.querySelector('.desktop-layout');
  expect(desktopLayout).toBeInTheDocument();
});
```

## Отчеты и мониторинг

### Coverage reports

```bash
# Генерация подробного отчета
npm run test -- --coverage --coverageReporters=text --coverageReporters=lcov

# Открытие HTML отчета
open coverage/lcov-report/index.html
```

### Failed tests reporting

```ts
// Настройка детального логирования ошибок
afterEach(() => {
  if (jest.getTimerCount() > 0) {
    console.warn(`Tests leaked ${jest.getTimerCount()} timers`);
  }
});
```

## Лучшие практики тестирования

### 1. Четкие имена тестов

```ts
// Плохо
test('test 1', () => { ... });

// Хорошо
test('renders product card with correct title and price', () => { ... });
```

### 2. AAA паттерн (Arrange, Act, Assert)

```ts
test('adds product to cart', () => {
  // Arrange
  const { result } = renderHook(() => useCart());
  const product = { id: '1', title: 'Test Product', price: 100 };

  // Act
  act(() => {
    result.current.addItem(product, 2);
  });

  // Assert
  expect(result.current.totalItems).toBe(2);
  expect(result.current.totalPrice).toBe(200);
});
```

### 3. Избегание хрупких тестов

```tsx
// Плохо - зависит от точной структуры DOM
const button = container.querySelectorAll('div > span > button')[0];

// Хорошо - использует семантические селекторы
const button = screen.getByRole('button', { name: /add to cart/i });
```

### 4. Использование fixtures

```ts
// fixtures/products.ts
export const mockProduct = {
  id: '1',
  title: 'Test Product',
  price: 100,
  category: 'electronics',
  description: 'Test description',
  image: 'test-image.jpg',
  rating: { rate: 4.5, count: 10 },
};

export const mockProducts = [
  mockProduct,
  { ...mockProduct, id: '2', title: 'Another Product' },
];
```

### 5. Проверка граничных условий

```ts
test('handles minimum price filter', () => {
  const { result } = renderHook(() => useProducts());

  act(() => {
    result.current.updateFilters({ minPrice: 0 });
  });

  expect(result.current.filters.minPrice).toBe(0);
});

test('handles maximum price filter', () => {
  const { result } = renderHook(() => useProducts());

  act(() => {
    result.current.updateFilters({ maxPrice: 999999 });
  });

  expect(result.current.filters.maxPrice).toBe(999999);
});
```

## Поддержка тестов

### Регулярное обновление

- Обновление тестов при изменении API
- Обновление fixtures при изменении структуры данных
- Проверка актуальности snapshot тестов

### Documentation

- Документирование новых тестов
- Обновление тестовой документации
- Обучение команды лучшим практикам тестирования
