# Архитектурные паттерны и решения

## Feature-Sliced Architecture (FSD)

### Описание

Проект использует архитектурный подход Feature-Sliced Design (FSD), который обеспечивает модульность, масштабируемость и легкость поддержки кода.

### Структура

```
src/
├── app/                          # Входная точка приложения
├── process/                      # Бизнес-процессы (cart, favorites, search)
├── entity/                       # Бизнес-сущности (product, user, category)
├── feature/                      # Фичи, соединяющие сущности
├── widget/                       # Композиционные виджеты
├── pages/                        # Страницы приложения
└── shared/                       # Переиспользуемые слои
```

### Уровни архитектуры

- **app** - точка входа и глобальные провайдеры
- **process** - бизнес-процессы, охватывающие несколько сущностей
- **entity** - бизнес-сущности их логика
- **feature** - фичи, соединяющие сущности
- **widget** - композиционные компоненты
- **pages** - страницы приложения
- **shared** - переиспользуемые компоненты и утилиты

## Паттерны проектирования

### 1. Dependency Injection (DI)

#### Описание

Все зависимости внедряются через конструкторы классов, что обеспечивает гибкость и тестируемость.

#### Использование

```ts
// В сервисах
class ProductService implements IProductService {
  constructor(private productApi: ProductApi) {}
}

// В компонентах через хуки
const productService = new ProductService(productApi);
```

#### Преимущества

- Легкость тестирования
- Гибкость замены зависимостей
- Четкое определение зависимостей

### 2. Adapter

#### Описание

Паттерн Adapter используется для HTTP клиента, позволяя легко заменить реализацию транспорта.

#### Использование

```ts
interface IHttpClient {
  get<T>(url: string, options?: RequestInit): Promise<T>;
  post<T>(url: string, data?: any, options?: RequestInit): Promise<T>;
  // ...
}

class HttpClient implements IHttpClient {
  // Реализация
}
```

#### Преимущества

- Легкая замена транспорта
- Единый интерфейс для разных реализаций
- Изоляция от конкретной реализации

### 3. Repository

#### Описание

Сервисы реализуют паттерн Repository, инкапсулируя логику доступа к данным.

#### Использование

```ts
interface IProductService {
  getAllProducts(
    options?: IFilterOptions
  ): Promise<{ products: IProduct[]; total: number }>;
  getProductById(id: string): Promise<IProduct>;
  // ...
}

class ProductService implements IProductService {
  // Реализация
}
```

#### Преимущества

- Изоляция бизнес-логики от источника данных
- Единый интерфейс для доступа к данным
- Легкость замены источника данных

### 4. DTO (Data Transfer Objects)

#### Описание

DTO используются для типизации данных, передаваемых между слоями приложения.

#### Использование

```ts
interface IProductListResponse {
  products: IProduct[];
  total: number;
  skip: number;
  limit: number;
}

interface IFilterRequest {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  // ...
}
```

#### Преимущества

- Четкая типизация данных
- Легкость поддержки
- Изоляция слоев друг от друга

### 5. State Management (Zustand)

#### Описание

Для управления состоянием приложения используется Zustand, обеспечивающий легковесное и гибкое решение.

#### Использование

```ts
// Глобальное состояние
export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      // Определение состояния
    }),
    {
      name: 'cart-storage',
    }
  )
);

// В хуках
export const useCart = () => {
  const {
    items,
    addItem,
    removeItem,
    // ...
  } = useCartStore();

  return {
    items,
    addItem,
    removeItem,
    // ...
  };
};
```

#### Преимущества

- Легковесность
- Простота использования
- Встроенное персистентное хранилище

## Архитектурные решения

### 1. Четкое разделение ответственности

#### UI слой

- Только отображение данных
- Обработка пользовательских действий
- Не содержит бизнес-логики

#### Hooks слой

- Логика взаимодействия с сервисами
- Управление локальным состоянием
- Трансформация данных для UI

#### Services слой

- Бизнес-логика
- Валидация данных
- Кэширование
- Взаимодействие с API

#### API слой

- Сетевые запросы
- Обработка ответов
- Преобразование данных

### 2. Типизация

#### Описание

Проект полностью типизирован с использованием TypeScript.

#### Использование

```ts
// Интерфейсы для сущностей
interface IProduct {
  id: string;
  title: string;
  price: number;
  // ...
}

// Типы для фильтров
interface IFilterOptions {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  // ...
}

// Типы для хуков
interface UseProductsReturn {
  products: IProduct[];
  loading: boolean;
  error: string | null;
  // ...
}
```

#### Преимущества

- Раннее обнаружение ошибок
- Улучшенная автодополнение
- Легкость рефакторинга

### 3. Кэширование

#### Описание

Реализовано кэширование на уровне сервисов для улучшения производительности.

#### Использование

```ts
class ProductService implements IProductService {
  private cache: Map<string, { data: any; timestamp: number }>;

  private isCacheValid(timestamp: number): boolean {
    return Date.now() - timestamp < CACHE_CONFIG.PRODUCT_CACHE_TTL;
  }

  private generateCacheKey(method: string, params?: any): string {
    return `${method}_${JSON.stringify(params || {})}`;
  }
}
```

#### Преимущества

- Уменьшение количества сетевых запросов
- Улучшение производительности
- Лучший пользовательский опыт

### 4. Модульность

#### Описание

Каждая фича является самодостаточным модулем с четкими границами.

#### Преимущества

- Легкость тестирования
- Независимая разработка
- Простота замены или удаления фич

## Best Practices

### 1. Именование

#### Файлы

- `ui.tsx` - для компонентов UI
- `index.ts` - для экспорта
- `*.css` - для стилей

#### Переменные

- `camelCase` для переменных и функций
- `PascalCase` для компонентов
- `UPPER_SNAKE_CASE` для констант

### 2. Структура файлов

#### Компоненты

```
button/
├── ui.tsx          # Реализация компонента
├── button.css      # Стили
└── index.ts        # Экспорт
```

#### Сервисы

```
product/
├── lib/
│   └── product-service.ts    # Реализация сервиса
├── types.ts                  # Типы, специфичные для сущности
└── index.ts                  # Экспорт
```

### 3. Тестирование

#### Описание

Архитектура позволяет легко тестировать каждый уровень:

- UI - компонентные тесты
- Hooks - юнит-тесты хуков
- Services - юнит-тесты бизнес-логики
- API - тесты интеграции

#### Преимущества

- Легкость написания тестов
- Изоляция тестируемых частей
- Надежность тестов
