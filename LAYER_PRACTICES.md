# Практики для каждого слоя архитектуры Marketplace

## Общая информация

Этот документ описывает лучшие практики для разработки каждого слоя архитектуры проекта Marketplace в соответствии с Feature-Sliced Design (FSD).

## app/ слой - Входная точка приложения

### Назначение

- Входная точка приложения
- Глобальные провайдеры и настройки
- Маршрутизация приложения

### Практики

- **Точка входа**: Один главный компонент (App.tsx) и один index.tsx
- **Провайдеры**: Все глобальные провайдеры (Router, Store, Theme) оборачивают приложение
- **Маршрутизация**: Использование React Router с централизованным определением маршрутов
- **Конфигурация**: Глобальные настройки и конфигурация приложения

### Структура

```
src/app/
├── app.tsx                 # Главный компонент приложения
├── index.tsx              # Точка входа
├── providers/             # Глобальные провайдеры
│   ├── router.tsx        # Маршрутизация
│   ├── store.tsx         # Провайдер состояния
│   ├── theme.tsx         # Провайдер темы
│   └── index.ts          # Комбинированные провайдеры
└── config/               # Конфигурация
    └── app-config.ts    # Основная конфигурация
```

### Пример кода

```tsx
// src/app/app.tsx
import { Providers } from './providers';

function App() {
  return (
    <Providers>
      <AppRouter />
    </Providers>
  );
}

export default App;
```

## process/ слой - Бизнес-процессы

### Назначение

- Бизнес-процессы, охватывающие несколько сущностей
- Состояние этих процессов хранится в глобальном хранилище
- Примеры: корзина, избранное, поиск

### Практики

- **Состояние**: Использование Zustand для глобального состояния
- **Сервисы**: Логика работы с процессами в отдельных сервисах
- **Хуки**: Кастомные хуки для работы с состоянием процессов
- **Персистентность**: Сохранение состояния в localStorage

### Структура

```
src/process/[process-name]/
├── lib/                  # Сервисы
│   └── [process]-service.ts # Сервис процесса
├── hooks/               # Хуки
│   └── use-[process].ts # Хук процесса
├── store/               # Состояние процесса
│   └── [process]-store.ts # Zustand store
└── types.ts            # Типы процесса
```

### Пример кода

```ts
// src/process/cart/lib/cart-service.ts
import { ICartService } from '@shared/lib/types';
import { IProduct } from '@types';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartState {
  items: ICartItem[];
  addItem: (product: IProduct, quantity?: number) => void;
  removeItem: (productId: string) => void;
  // другие методы
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, quantity = 1) => {
        // реализация
      },
      removeItem: productId => {
        // реализация
      },
    }),
    {
      name: 'cart-storage',
      partialize: state => ({ items: state.items }),
    }
  )
);

class CartService implements ICartService {
  getCartItems(): ICartItem[] {
    return useCartStore.getState().items;
  }

  // другие методы
}
```

## entity/ слой - Бизнес-сущности

### Назначение

- Бизнес-сущности (Product, User, Category)
- Их логика и поведение
- Взаимодействие с сервисами

### Практики

- **Самодостаточность**: Каждая сущность должна быть максимально независимой
- **Типизация**: Четкая типизация всех аспектов сущности
- **Валидация**: Валидация данных на уровне сущности
- **Доменная логика**: Логика, относящаяся только к этой сущности

### Структура

```
src/entity/[entity-name]/
├── lib/                 # Логика сущности
│   └── [entity]-service.ts # Сервис сущности
├── ui/                  # UI компоненты сущности
│   └── [entity]-card/  # Карточка сущности
├── hooks/              # Хуки сущности
│   └── use-[entity].ts # Хук сущности
├── types.ts           # Типы сущности
└── utils.ts           # Утилиты сущности
```

### Пример кода

```ts
// src/entity/product/lib/product-service.ts
import { IProductService } from '@shared/lib/types';
import { IProduct, IFilterOptions } from '@types';
import ProductApi from '@shared/api/product-api';

class ProductService implements IProductService {
  constructor(private productApi: ProductApi) {}

  async getAllProducts(
    options?: IFilterOptions
  ): Promise<{ products: IProduct[]; total: number }> {
    const response = await this.productApi.getAllProducts(options);
    return {
      products: response.products,
      total: response.total,
    };
  }

  async getProductById(id: string): Promise<IProduct> {
    return await this.productApi.getProductById(id);
  }

  // другие методы
}
```

## feature/ слой - Фичи

### Назначение

- Фичи, соединяющие сущности
- Независимые функциональные блоки
- Могут использоваться на нескольких страницах

### Практики

- **Фокусированность**: Каждая фича решает одну конкретную задачу
- **Независимость**: Фича должна быть независимой от других фич
- **Интеграция**: Использование сущностей и процессов для реализации фичи
- **Тестируемость**: Каждая фича должна быть легко тестируемой

### Структура

```
src/feature/[feature-name]/
├── ui/                  # UI компонент фичи
├── lib/                 # Логика фичи
├── hooks/              # Хуки фичи
├── types.ts           # Типы фичи
└── utils.ts           # Утилиты фичи
```

### Пример кода

```tsx
// src/feature/add-to-cart/ui.tsx
import React from 'react';
import { Button } from '@shared/ui';
import { useCart } from '@process/cart/hooks/use-cart';
import { IProduct } from '@types';

interface AddToCartProps {
  product: IProduct;
  quantity?: number;
}

export const AddToCart: React.FC<AddToCartProps> = ({
  product,
  quantity = 1,
}) => {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem(product, quantity);
  };

  return (
    <Button variant="primary" onClick={handleAddToCart}>
      Добавить в корзину
    </Button>
  );
};
```

## widget/ слой - Композиционные виджеты

### Назначение

- Композиционные компоненты из нескольких фич
- Сложные UI-блоки
- Используются на нескольких страницах

### Практики

- **Композиция**: Сборка из нескольких фич
- **Многофункциональность**: Виджет может содержать несколько фич
- **Адаптивность**: Виджеты должны быть адаптивными
- **Переиспользуемость**: Виджеты должны быть переиспользуемыми

### Структура

```
src/widget/[widget-name]/
├── ui.tsx              # Композиционный компонент
├── [widget-name].css  # Стили виджета
└── index.ts           # Экспорт
```

### Пример кода

```tsx
// src/widget/header/ui.tsx
import React from 'react';
import { Container, Badge } from '@shared/ui';
import { useCart } from '@process/cart/hooks/use-cart';
import { Link } from 'react-router-dom';

export const Header: React.FC = () => {
  const { totalItems } = useCart();

  return (
    <header>
      <Container>
        <nav>
          <Link to="/">Главная</Link>
          <Link to="/cart">
            Корзина
            {totalItems > 0 && <Badge>{totalItems}</Badge>}
          </Link>
        </nav>
      </Container>
    </header>
  );
};
```

## pages/ слой - Страницы

### Назначение

- Страницы приложения
- Компоненты верхнего уровня
- Используют фичи и виджеты

### Практики

- **Композиция**: Сборка из виджетов, фич и сущностей
- **Маршрутизация**: Соответствие маршрутам приложения
- **Загрузка данных**: Загрузка данных на уровне страницы
- **Обработка ошибок**: Обработка ошибок загрузки данных

### Структура

```
src/pages/[page-name]/
├── ui.tsx              # Основной компонент страницы
├── [page-name].css    # Стили страницы
└── index.ts           # Экспорт
```

### Пример кода

```tsx
// src/pages/main/ui.tsx
import React from 'react';
import { Container, Card } from '@shared/ui';
import { useProducts } from '@shared/hooks';
import { ProductCard } from '@feature/product-card/ui';

export const MainPage: React.FC = () => {
  const { products, loading, error } = useProducts();

  if (loading) return <div>Загрузка...</div>;
  if (error) return <div>Ошибка: {error}</div>;

  return (
    <Container>
      <div className="main-page">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </Container>
  );
};
```

## shared/ слой - Переиспользуемые компоненты

### Назначение

- Переиспользуемые компоненты и утилиты
- Общие сервисы и хуки
- API слой

### Практики

- **Атомарность**: Компоненты должны быть минимально возможными
- **Универсальность**: Компоненты должны быть применимы в разных контекстах
- **Конфигурируемость**: Компоненты должны быть настраиваемыми
- **Документация**: Все компоненты должны быть задокументированы

### Структура

```
src/shared/
├── api/               # API слой
│   ├── http-client.ts # HTTP клиент
│   ├── [entity]-api.ts # API сущности
│   └── index.ts       # Экспорт
├── lib/               # Библиотека общих утилит
│   ├── types.ts       # Общие типы
│   ├── constants.ts   # Константы
│   ├── utils.ts       # Утилиты
│   └── services.ts    # Общие сервисы
├── ui/                # Атомарные UI компоненты
│   ├── button/       # Кнопка
│   ├── input/        # Инпут
│   └── index.ts      # Экспорт
├── hooks/            # Общие хуки
│   └── index.ts      # Экспорт
└── store/            # Глобальное состояние
    └── index.ts      # Экспорт
```

### Пример кода

```tsx
// src/shared/ui/button/ui.tsx
import React from 'react';
import './button.css';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
  onClick?: () => void;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'medium',
  onClick,
  disabled = false,
}) => {
  const baseClass = 'mp-button';
  const classes = [
    baseClass,
    `${baseClass}--${variant}`,
    `${baseClass}--${size}`,
    disabled && `${baseClass}--disabled`,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
};
```

## Практики взаимодействия между слоями

### 1. Зависимости

- Слои могут зависеть только от нижележащих слоев
- `pages` → `widget` → `feature` → `entity` → `shared`
- `process` может использовать `shared`
- `app` может использовать все остальные слои

### 2. Передача данных

- Использование типов и интерфейсов для передачи данных
- Валидация данных на границах слоев
- Использование DTO для API взаимодействия

### 3. Состояние

- Локальное состояние в компонентах
- Глобальное состояние в `process` слое
- Нет глобального состояния в `feature`, `widget`, `pages`

## Практики тестирования по слоям

### 1. shared/ слой

- Unit тесты для утилит
- Component тесты для UI компонентов
- Integration тесты для API слоя

### 2. entity/ слой

- Unit тесты для сервисов
- Component тесты для UI компонентов сущности
- Тесты валидации данных

### 3. process/ слой

- Unit тесты для сервисов
- Тесты состояния (Zustand stores)
- Integration тесты для взаимодействия с API

### 4. feature/ слой

- Component тесты для UI
- Integration тесты для взаимодействия с сущностями
- Тесты бизнес-логики фичи

### 5. widget/ и pages/ слои

- Component тесты
- Integration тесты
- E2E тесты для критических пользовательских сценариев

## Практики документирования по слоям

### 1. Каждый слой

- README файл с описанием слоя
- Документация для каждого модуля
- Примеры использования

### 2. API документация

- Документация для каждого endpoint
- Описание типов запросов и ответов
- Примеры использования

### 3. Архитектурная документация

- Описание взаимодействия между слоями
- Диаграммы архитектуры
- Паттерны использования
