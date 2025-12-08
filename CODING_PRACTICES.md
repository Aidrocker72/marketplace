# Практики кодирования в проекте Marketplace

## Общая информация

Этот документ описывает лучшие практики кодирования, которые применяются в проекте Marketplace. Эти практики направлены на обеспечение качества кода, его читаемости, поддерживаемости и надежности.

## Общие принципы

### 1. Чистый код (Clean Code)

- Код должен быть понятным и легко читаемым
- Использование осмысленных имен переменных, функций и классов
- Функции должны выполнять одну задачу
- Минимизация сложности (Cyclomatic Complexity)
- Следование принципу DRY (Don't Repeat Yourself)

### 2. SOLID принципы

- **Single Responsibility Principle**: каждый модуль/класс/функция должна иметь только одну причину для изменения
- **Open/Closed Principle**: сущности должны быть открыты для расширения, но закрыты для модификации
- **Liskov Substitution Principle**: объекты в программе должны быть заменяемы экземплярами их подтипов
- **Interface Segregation Principle**: клиенты не должны зависеть от интерфейсов, которые они не используют
- **Dependency Inversion Principle**: зависимости должны строиться на абстракциях, а не на конкретных реализациях

### 3. KISS (Keep It Simple, Stupid)

- Простота кода превыше всего
- Избегать излишней сложности
- Предпочтение простым решениям сложным

### 4. YAGNI (You Aren't Gonna Need It)

- Не писать код, который "может пригодиться потом"
- Реализовывать только то, что действительно нужно сейчас
- Избегать преждевременной оптимизации

## TypeScript практики

### 1. Типизация

- Использование строгой типизации (strict mode)
- Предпочтение интерфейсов типам (`interface` vs `type`)
- Использование дженериков для переиспользуемых компонентов
- Определение всех типов явно

```ts
// Плохо
const user: any = {};

// Хорошо
interface User {
  id: string;
  name: string;
  email: string;
}

const user: User = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
};
```

### 2. Использование readonly

- Использование `readonly` для неизменяемых свойств
- Использование `ReadonlyArray` для неизменяемых массивов

```ts
// Хорошо
interface Product {
  readonly id: string;
  readonly title: string;
  price: number; // изменяемое свойство
}

const products: ReadonlyArray<Product> = getProducts();
```

### 3. Проверка типов

- Использование type guards для проверки типов во время выполнения
- Использование `asserts` для проверки условий

```ts
// Type guard
function isProduct(obj: any): obj is IProduct {
  return (
    obj &&
    typeof obj.id === 'string' &&
    typeof obj.title === 'string' &&
    typeof obj.price === 'number'
  );
}

// Assertion function
function assert(condition: boolean, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}
```

## React практики

### 1. Компоненты

- Использование функциональных компонентов с хуками
- Предпочтение `React.memo` для компонентов, которые редко перерисовываются
- Использование `useCallback` и `useMemo` для оптимизации

```tsx
// Хорошо
const ProductCard = React.memo(({ product, onAddToCart }) => {
  const handleAddToCart = useCallback(() => {
    onAddToCart(product);
  }, [product, onAddToCart]);

  return (
    <div>
      <h3>{product.title}</h3>
      <button onClick={handleAddToCart}>Добавить в корзину</button>
    </div>
  );
});
```

### 2. Хуки

- Создание кастомных хуков для повторно используемой логики
- Использование `useEffect` с правильными зависимостями
- Избегание мутаций в хуках

```ts
// Хорошо
function useProducts(initialFilters?: IFilterOptions) {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await productService.getAllProducts(initialFilters);
        setProducts(data.products);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [initialFilters]); // Правильные зависимости

  return { products, loading };
}
```

### 3. Обработка ошибок

- Использование Error Boundary для обработки ошибок
- Централизованная обработка ошибок
- Понятные сообщения об ошибках для пользователей

```tsx
// Error Boundary
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    // Отправка ошибки в сервис мониторинга
  }

  render() {
    if (this.state.hasError) {
      return <div>Что-то пошло не так.</div>;
    }

    return this.props.children;
  }
}
```

## Архитектурные практики

### 1. Feature-Sliced Design

- Четкое разделение по слоям: app, process, entity, feature, widget, pages, shared
- Зависимости только вниз по иерархии
- Самодостаточные слайсы
- Минимальные связи между слоями

### 2. Dependency Injection

- Все зависимости внедряются через конструкторы/пропсы
- Легкость замены зависимостей
- Упрощение тестирования

```ts
// Хорошо
class ProductService {
  constructor(private productApi: ProductApi) {}

  async getAllProducts() {
    return await this.productApi.getAllProducts();
  }
}
```

### 3. Separation of Concerns

- Разделение логики: UI, бизнес-логика, работа с API
- Каждый модуль отвечает за свою зону ответственности
- Избегание смешивания слоев

## Практики безопасности

### 1. Защита от XSS

- Автоматическая экранизация React
- Проверка пользовательского ввода
- Санитизация данных перед отображением

```tsx
// Хорошо - React автоматически экранирует
<div>{userInput}</div>

// Осторожно при использовании dangerouslySetInnerHTML
<div dangerouslySetInnerHTML={{ __html: sanitizedContent }} />
```

### 2. Валидация данных

- Проверка данных на уровне UI
- Валидация на уровне сервисов
- Проверка структуры данных от API

```ts
// Хорошо
function validateProduct(product: any): product is IProduct {
  if (!product || typeof product !== 'object') {
    throw new Error('Invalid product structure');
  }

  if (typeof product.id !== 'string' || typeof product.title !== 'string') {
    throw new Error('Product missing required fields');
  }

  return true;
}
```

## Производительность

### 1. Оптимизация рендеринга

- Использование `React.memo` для компонентов
- Использование `useMemo` для вычислений
- Использование `useCallback` для коллбэков
- Избегание создания объектов в рендере

```tsx
// Плохо
function BadComponent({ items }) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id} onClick={() => console.log(item)}>
          {' '}
          {/* Новый коллбэк каждый раз */}
          {item.name}
        </li>
      ))}
    </ul>
  );
}

// Хорошо
function GoodComponent({ items, onItemClick }) {
  const memoizedItems = useMemo(
    () =>
      items.map(item => (
        <li key={item.id} onClick={() => onItemClick(item)}>
          {item.name}
        </li>
      )),
    [items, onItemClick]
  );

  return <ul>{memoizedItems}</ul>;
}
```

### 2. Lazy loading

- Использование `React.lazy` для компонентов
- Code splitting по маршрутам
- Загрузка только необходимых данных

```tsx
// Хорошо
const ProductDetailPage = lazy(() => import('./ProductDetailPage'));
const CartPage = lazy(() => import('./CartPage'));

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </Suspense>
  );
}
```

## Тестирование

### 1. Тестирование бизнес-логики

- Unit тесты для сервисов
- Тестирование граничных условий
- Тестирование обработки ошибок

```ts
// Хорошо
describe('ProductService', () => {
  test('should return products with correct total', async () => {
    const mockApi = {
      getAllProducts: jest.fn().mockResolvedValue({
        products: [{ id: '1', title: 'Test' }],
        total: 1,
      }),
    } as unknown as ProductApi;

    const service = new ProductService(mockApi);
    const result = await service.getAllProducts();

    expect(result.total).toBe(1);
    expect(result.products).toHaveLength(1);
  });
});
```

### 2. Тестирование UI

- Тестирование пользовательских взаимодействий
- Использование React Testing Library
- Тестирование различных состояний

```tsx
// Хорошо
test('calls onAddToCart when button is clicked', async () => {
  const mockOnAddToCart = jest.fn();
  const mockProduct = { id: '1', title: 'Test Product', price: 100 };

  render(<ProductCard product={mockProduct} onAddToCart={mockOnAddToCart} />);

  const button = screen.getByRole('button', { name: /add to cart/i });
  fireEvent.click(button);

  expect(mockOnAddToCart).toHaveBeenCalledWith(mockProduct);
});
```

## Практики документирования

### 1. JSDoc

- Документирование всех публичных функций
- Описание параметров и возвращаемых значений
- Примеры использования

````ts
/**
 * Calculates the total price of items in the cart
 * @param items - Array of cart items
 * @returns Total price as number
 * @example
 * ```ts
 * const total = calculateTotalPrice([
 *   { product: { price: 100 }, quantity: 2 },
 *   { product: { price: 50 }, quantity: 1 }
 * ]);
 * // Returns 250
 * ```
 */
function calculateTotalPrice(items: ICartItem[]): number {
  return items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );
}
````

### 2. Inline комментарии

- Объяснение сложной логики
- Временные решения (с пометкой TODO/FIXME)
- Предупреждения о потенциальных проблемах

```ts
// TODO: Replace with real API when available
const mockProducts = [{ id: '1', title: 'Mock Product', price: 0 }];

// FIXME: This workaround is needed because of API limitation
// Remove after API update in version 2.1
const processedData = rawData.map(item => ({
  ...item,
  specialField: item.oldField || item.newField,
}));
```

## Практики рефакторинга

### 1. Когда рефакторить

- При добавлении новой функциональности
- При обнаружении дублирования кода
- При улучшении производительности
- При улучшении читаемости

### 2. Техники рефакторинга

- Extract Function для длинных функций
- Replace Conditional with Polymorphism
- Introduce Parameter Object для множества параметров
- Replace Temp with Query

```ts
// До рефакторинга
function calculatePrice(product: IProduct, quantity: number, user: IUser) {
  let price = product.price * quantity;

  if (user.isPremium) {
    price *= 0.9;
  }

  if (product.category === 'electronics') {
    price += 10;
  }

  if (price > 1000) {
    price *= 0.95;
  }

  return price;
}

// После рефакторинга
function calculatePrice(
  product: IProduct,
  quantity: number,
  user: IUser
): number {
  const basePrice = calculateBasePrice(product, quantity);
  const discountedPrice = applyDiscounts(basePrice, product, user);
  return addAdditionalCharges(discountedPrice, product);
}

function calculateBasePrice(product: IProduct, quantity: number): number {
  return product.price * quantity;
}

function applyDiscounts(price: number, product: IProduct, user: IUser): number {
  let result = price;

  if (user.isPremium) {
    result *= 0.9;
  }

  if (price > 1000) {
    result *= 0.95;
  }

  return result;
}

function addAdditionalCharges(price: number, product: IProduct): number {
  if (product.category === 'electronics') {
    return price + 10;
  }
  return price;
}
```

## Практики обработки ошибок

### 1. Централизованная обработка

- Единый обработчик ошибок
- Логирование ошибок
- Отправка ошибок в сервис мониторинга

```ts
class ErrorHandler {
  static handle(error: Error, context?: string) {
    console.error(`Error in ${context}:`, error);

    // Отправка в сервис мониторинга
    if (process.env.NODE_ENV === 'production') {
      // reportErrorToService(error, context);
    }
  }
}

// Использование
try {
  await someAsyncOperation();
} catch (error) {
  ErrorHandler.handle(error, 'ProductService.fetchProduct');
  throw error; // или возврат дефолтного значения
}
```

### 2. Пользовательские сообщения

- Понятные сообщения об ошибках
- Локализация сообщений
- Отдельные сообщения для разных типов ошибок

```ts
enum ErrorMessage {
  NETWORK_ERROR = 'Сетевая ошибка. Проверьте подключение.',
  PRODUCT_NOT_FOUND = 'Товар не найден. Попробуйте другой запрос.',
  SERVER_ERROR = 'Ошибка сервера. Попробуйте позже.',
}

function getUserErrorMessage(errorCode: string): string {
  switch (errorCode) {
    case 'NETWORK_ERROR':
      return ErrorMessage.NETWORK_ERROR;
    case 'PRODUCT_NOT_FOUND':
      return ErrorMessage.PRODUCT_NOT_FOUND;
    default:
      return ErrorMessage.SERVER_ERROR;
  }
}
```

## Практики работы с состоянием

### 1. Zustand паттерны

- Использование middleware для персистентности
- Разделение состояния на логические части
- Использование селекторов для оптимизации

```ts
// Хорошо
interface CartState {
  items: ICartItem[];
  total: number;
  addItem: (item: ICartItem) => void;
  removeItem: (productId: string) => void;
  getTotal: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  total: 0,
  addItem: item =>
    set(state => ({
      items: [...state.items, item],
      total: state.total + item.product.price * item.quantity,
    })),
  removeItem: productId =>
    set(state => {
      const newItems = state.items.filter(
        item => item.product.id !== productId
      );
      return {
        items: newItems,
        total: newItems.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        ),
      };
    }),
  getTotal: () =>
    get().items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    ),
}));
```

### 2. Избегание ненужных перерисовок

- Использование селекторов
- Оптимизация подписок
- Использование shallow равенства

```ts
// Хорошо
const cartItems = useCartStore(state => state.items); // Только items
const cartTotal = useCartStore(state => state.total); // Только total

// Плохо
const { items, total } = useCartStore(); // Подписка на всё состояние
```

## Заключение

Следование этим практикам помогает создавать качественный, поддерживаемый и надежный код. Важно постоянно обучаться новым практикам и адаптировать их под конкретные условия проекта.
