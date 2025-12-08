# Архитектура проекта Marketplace

## Общая архитектура

Проект использует архитектурный подход **Feature-Sliced Architecture (FSD)**, который обеспечивает четкое разделение ответственности и масштабируемость.

### Уровни архитектуры

```
UI → Hooks → Services → API → HttpClient
```

Каждый уровень имеет свою конкретную задачу:
- **UI** - отображение данных и обработка пользовательских действий
- **Hooks** - логика взаимодействия с сервисами и управление локальным состоянием
- **Services** - бизнес-логика и координация между API и хранилищем
- **API** - работа с сетевыми запросами
- **HttpClient** - низкоуровневая работа с HTTP протоколом

## Паттерны проектирования

### 1. Dependency Injection (DI)

Все сервисы и API инстансы внедряются через конструкторы классов:

```typescript
// Пример внедрения зависимостей
class ProductService implements IProductService {
  constructor(private productApi: ProductApi) {}
}
```

### 2. Adapter

HttpClient реализует паттерн Adapter, позволяющий легко заменить транспорт:

```typescript
interface IHttpClient {
  get<T>(url: string, options?: RequestInit): Promise<T>;
  post<T>(url: string, data?: any, options?: RequestInit): Promise<T>;
  // ...
}
```

### 3. DTO (Data Transfer Objects)

Для типизации данных API используются DTO:

```typescript
interface IProductListResponse {
  products: IProduct[];
  total: number;
  skip: number;
  limit: number;
}
```

### 4. Entity и Value Objects

Сущности (Entities) и объекты значений (Value Objects) используются для представления бизнес-объектов:

```typescript
interface IProduct {
  id: string;
  title: string;
  description: string;
  price: number;
  // ...
}
```

### 5. Repository (через сервисы)

Сервисы реализуют паттерн Repository, инкапсулируя логику доступа к данным:

```typescript
interface IProductService {
  getAllProducts(options?: IFilterOptions): Promise<{ products: IProduct[]; total: number }>;
  getProductById(id: string): Promise<IProduct>;
  // ...
}
```

## Слои архитектуры

### app/
- Входная точка приложения
- Глобальные провайдеры (Router, Store)
- Конфигурация приложения

### process/
- Бизнес-процессы, охватывающие несколько сущностей
- Корзина, избранное, поиск
- Состояние этих процессов хранится в глобальном хранилище

### entity/
- Бизнес-сущности (Product, User, Category)
- Их логика и поведение
- Взаимодействие с сервисами

### feature/
- Фичи, соединяющие сущности
- Добавление в корзину, в избранное
- Фильтрация продуктов

### widget/
- Композиционные компоненты
- Сборка страниц из фич и компонентов
- Сложные UI-блоки

### pages/
- Страницы приложения
- Компоненты верхнего уровня
- Используют фичи и виджеты

### shared/
- Переиспользуемые слои
- Общие компоненты, хуки, утилиты
- API и сервисы

## Типизация

Проект полностью типизирован с использованием TypeScript:
- Все интерфейсы и типы определены в `types/` и `shared/lib/types.ts`
- DTO для API слоя
- Типизированные хуки и компоненты
- Строгая типизация состояния в Zustand

## Состояние приложения

### Глобальное состояние (Zustand)
- Корзина и избранное
- Кэшированные данные (категории, часто используемые данные)

### Локальное состояние
- Состояние компонентов
- Временные данные (формы, фильтры на странице)

## Кэширование

Реализовано кэширование на уровне сервисов:

```typescript
class ProductService implements IProductService {
  private cache: Map<string, { data: any; timestamp: number }>;
  
  private isCacheValid(timestamp: number): boolean {
    return Date.now() - timestamp < CACHE_CONFIG.PRODUCT_CACHE_TTL;
  }
}
```

## Модульность

Каждая фича является самодостаточным модулем:
- Имеет свои типы, компоненты, хуки
- Может быть независимо протестирована
- Легко заменяема или модифицируема

## Тестирование

Архитектура позволяет легко тестировать:
- Компоненты (UI уровень)
- Хуки (с использованием React Testing Library)
- Сервисы (юнит-тесты)
- API слой (моки)

## Масштабируемость

Архитектура обеспечивает масштабируемость:
- Новые фичи добавляются в отдельные папки
- Новые сущности добавляются в entity/
- Новые страницы добавляются в pages/
- Связывание происходит через shared/ слой