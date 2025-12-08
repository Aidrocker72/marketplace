# Тестирование в проекте Marketplace

## Общая информация

Проект разработан с учетом тестируемости на всех уровнях архитектуры. Благодаря использованию Feature-Sliced Architecture (FSD) и четкому разделению ответственности, каждый слой может быть протестирован независимо.

## Стратегия тестирования

### Unit тесты

- **Модули**: сервисы, хуки, утилиты
- **Инструменты**: Jest, React Testing Library
- **Цель**: тестирование бизнес-логики и логики компонентов

### Integration тесты

- **Модули**: взаимодействие между слоями (сервисы + API, хуки + сервисы)
- **Инструменты**: Jest, React Testing Library
- **Цель**: проверка корректной работы взаимодействия между модулями

### Component тесты

- **Модули**: UI компоненты
- **Инструменты**: React Testing Library
- **Цель**: проверка корректной работы компонентов и их взаимодействия с пользователем

## Структура тестов

### Для компонентов

```
src/shared/ui/button/
├── ui.tsx
├── button.css
├── index.ts
└── ui.test.tsx          # Тесты компонента
```

### Для хуков

```
src/shared/hooks/
├── use-products.ts
├── use-products.test.ts  # Тесты хука
├── use-cart.ts
└── use-cart.test.ts
```

### Для сервисов

```
src/entity/product/lib/
├── product-service.ts
└── product-service.test.ts   # Тесты сервиса
```

## Примеры тестов

### Тестирование UI компонента

```tsx
// Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './ui';

describe('Button Component', () => {
  test('renders button with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  test('calls onClick handler when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);

    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test('applies correct variant class', () => {
    render(<Button variant="primary">Click me</Button>);
    expect(screen.getByText('Click me')).toHaveClass('mp-button--primary');
  });
});
```

### Тестирование хука

```ts
// useProducts.test.ts
import { renderHook, act } from '@testing-library/react';
import { useProducts } from './use-products';

// Мок сервиса
jest.mock('@shared/lib/services', () => ({
  productService: {
    getAllProducts: jest.fn(),
  },
}));

describe('useProducts Hook', () => {
  test('should fetch products on mount', async () => {
    const mockProducts = [{ id: '1', title: 'Product 1' }];
    (
      productService.getAllProducts as jest.MockedFunction<any>
    ).mockResolvedValue({ products: mockProducts, total: 1 });

    const { result } = renderHook(() => useProducts());

    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });

    expect(result.current.products).toEqual(mockProducts);
    expect(result.current.loading).toBe(false);
  });

  test('should update filters', () => {
    const { result } = renderHook(() => useProducts());

    act(() => {
      result.current.updateFilters({ category: 'electronics' });
    });

    expect(result.current.filters.category).toBe('electronics');
  });
});
```

### Тестирование сервиса

```ts
// ProductService.test.ts
import { ProductService } from './product-service';
import { ProductApi } from '@shared/api';

// Мок API
const mockProductApi = {
  getAllProducts: jest.fn(),
  getProductById: jest.fn(),
} as unknown as ProductApi;

describe('ProductService', () => {
  let productService: ProductService;

  beforeEach(() => {
    productService = new ProductService(mockProductApi);
  });

  test('should fetch products', async () => {
    const mockResponse = { products: [], total: 0 };
    mockProductApi.getAllProducts.mockResolvedValue(mockResponse);

    const result = await productService.getAllProducts();

    expect(mockProductApi.getAllProducts).toHaveBeenCalled();
    expect(result).toEqual(mockResponse);
  });

  test('should cache products', async () => {
    const mockResponse = {
      products: [{ id: '1', title: 'Product' }],
      total: 1,
    };
    mockProductApi.getAllProducts.mockResolvedValue(mockResponse);

    await productService.getAllProducts();
    const result2 = await productService.getAllProducts();

    expect(mockProductApi.getAllProducts).toHaveBeenCalledTimes(1);
    expect(result2).toEqual(mockResponse);
  });
});
```

## Тестирование страниц

### Пример теста для страницы

```tsx
// MainPage.test.tsx
import { render, screen, waitFor } from '@testing-library/react';
import { MainPage } from './ui';

// Мок хука
jest.mock('@shared/hooks', () => ({
  useProducts: () => ({
    products: [{ id: '1', title: 'Test Product', price: 100 }],
    loading: false,
    error: null,
  }),
}));

describe('MainPage', () => {
  test('should render products', () => {
    render(<MainPage />);

    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('$100')).toBeInTheDocument();
  });

  test('should show loading state', () => {
    (useProducts as jest.Mock).mockReturnValue({
      products: [],
      loading: true,
      error: null,
    });

    render(<MainPage />);
    expect(screen.getByText('Загрузка продуктов...')).toBeInTheDocument();
  });
});
```

## Инструменты тестирования

### Jest

- Основной фреймворк для unit-тестов
- Поддержка мокирования
- Интеграция с TypeScript

### React Testing Library

- Тестирование компонентов
- Фокус на пользовательском взаимодействии
- Поддержка асинхронных операций

### Mocking

- Мокирование сервисов и API
- Мокирование хуков
- Создание фикстур для тестов

## Покрытие кода

### Цели

- Unit тесты: 80% покрытие для бизнес-логики
- Component тесты: 70% покрытие для UI компонентов
- Integration тесты: 60% покрытие для критических путей

### Отчеты

```bash
npm run test -- --coverage
```

## CI/CD интеграция

### GitHub Actions

```yaml
- name: Run tests
  run: npm run test -- --coverage --ci --reporters=default --reporters=jest-junit

- name: Upload coverage to Codecov
  uses: codecov/codecov-action@v1
```

## Лучшие практики

### 1. Четкое разделение тестов

- Arrange (подготовка)
- Act (действие)
- Assert (проверка)

### 2. Использование моков

- Мокирование внешних зависимостей
- Использование фикстур для данных
- Изоляция тестируемого модуля

### 3. Тестирование граничных условий

- Пустые состояния
- Ошибки
- Граничные значения фильтров

### 4. Именование тестов

- Четкое описание ожидаемого поведения
- Использование паттерна: "should [expected behavior] when [condition]"

## Запуск тестов

### Команды

```bash
# Запуск всех тестов
npm run test

# Запуск тестов с покрытием
npm run test:coverage

# Запуск тестов в watch режиме
npm run test:watch

# Запуск конкретного теста
npm run test -- src/shared/ui/button/ui.test.tsx
```

## Тестирование асинхронных операций

### Пример

```ts
test('should handle async operations', async () => {
  const { result } = renderHook(() => useProducts());

  // Ожидание завершения асинхронной операции
  await waitFor(() => {
    expect(result.current.loading).toBe(false);
  });

  expect(result.current.products.length).toBeGreaterThan(0);
});
```

## Тестирование ошибок

### Пример

```ts
test('should handle errors', async () => {
  (productService.getAllProducts as jest.MockedFunction<any>).mockRejectedValue(
    new Error('Network error')
  );

  const { result } = renderHook(() => useProducts());

  await waitFor(() => {
    expect(result.current.error).toBe('Network error');
  });
});
```
