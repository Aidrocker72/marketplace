# Миграция и обновления в проекте Marketplace

## Общая информация

Этот документ описывает процессы миграции и обновления различных компонентов проекта. Он поможет при обновлении зависимостей, архитектурных изменений или переходе на новые версии технологий.

## Обновление зависимостей

### React и React DOM

#### Текущая версия

- React: 18.2.0
- React DOM: 18.2.0

#### Процесс обновления

```bash
# Проверка доступных обновлений
npm outdated react react-dom

# Обновление до последней версии
npm update react react-dom

# Или обновление до конкретной версии
npm install react@latest react-dom@latest
```

#### Проверки после обновления

- Совместимость с React Router
- Совместимость с другими зависимостями
- Работа всех компонентов
- Работа хуков

### React Router

#### Текущая версия

- React Router DOM: 6.8.1

#### Процесс обновления

```bash
npm install react-router-dom@latest
```

#### Изменения при обновлении

- Проверка совместимости с API Router
- Проверка работы навигации
- Проверка работы useParams, useNavigate и других хуков

### Zustand

#### Текущая версия

- Zustand: 4.3.6

#### Процесс обновления

```bash
npm install zustand@latest
```

#### Проверки после обновления

- Работа persist middleware
- Работа всех store
- Персистентность данных

### TypeScript

#### Текущая версия

- TypeScript: 4.9.5

#### Процесс обновления

```bash
npm install typescript@latest
```

#### Проверки после обновления

- Работа всех типов
- Работа интерфейсов
- Отсутствие новых ошибок компиляции

## Архитектурные миграции

### Переход на новую версию FSD

#### Описание

Если планируется переход на новую версию Feature-Sliced Design.

#### План миграции

1. Анализ изменений в спецификации FSD
2. Создание плана поэтапной миграции
3. Обновление структуры директорий
4. Обновление импортов
5. Обновление документации

#### Пример миграции

```bash
# Старая структура
src/
├── components/
├── containers/
└── views/

# Новая структура
src/
├── app/
├── process/
├── entity/
├── feature/
├── widget/
├── pages/
└── shared/
```

### Переход с Zustand на Redux Toolkit

#### Описание

Шаги для перехода с Zustand на Redux Toolkit.

#### План миграции

1. Установка Redux Toolkit

```bash
npm install @reduxjs/toolkit react-redux
```

2. Создание store

```ts
// store/index.ts
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './slices/cartSlice';
import favoritesReducer from './slices/favoritesSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    favorites: favoritesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

3. Создание слайсов

```ts
// store/slices/cartSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ICartItem } from '@types';

interface CartState {
  items: ICartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<ICartItem>) => {
      // Логика добавления
    },
    // другие редьюсеры
  },
});

export const { addItem, removeItem } = cartSlice.actions;
export default cartSlice.reducer;
```

4. Обновление компонентов

```tsx
// Вместо Zustand хука
import { useSelector, useDispatch } from 'react-redux';
import { addItem, RootState } from '../store';

const CartComponent = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const handleAddItem = (item: ICartItem) => {
    dispatch(addItem(item));
  };

  return (
    // JSX
  );
};
```

5. Удаление Zustand зависимостей

```bash
npm uninstall zustand
```

## Миграция API слоя

### Переход с fake API на реальный API

#### Описание

Шаги для перехода с тестового API на настоящий.

#### План миграции

1. Обновление конфигурации

```ts
// app/config/app-config.ts
export const APP_CONFIG = {
  // Ранее: apiUrl: 'https://fakestoreapi.com'
  apiUrl: process.env.REACT_APP_API_URL || 'https://your-real-api.com',
  defaultPageSize: 12,
};
```

2. Обновление HTTP клиента при необходимости
3. Обновление DTO при изменении структуры данных
4. Обновление валидации данных
5. Обновление обработки ошибок

### Переход с REST на GraphQL

#### Описание

Шаги для перехода с REST API на GraphQL.

#### План миграции

1. Установка Apollo Client

```bash
npm install @apollo/client graphql
```

2. Создание Apollo Provider

```tsx
// app/providers/apollo.tsx
import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client';

const client = new ApolloClient({
  uri: 'https://your-graphql-endpoint.com/graphql',
  cache: new InMemoryCache(),
});

export const ApolloProviderWrapper = ({
  children,
}: {
  children: React.ReactNode;
}) => <ApolloProvider client={client}>{children}</ApolloProvider>;
```

3. Обновление API слоя

```ts
// shared/api/graphql-client.ts
import { gql, useQuery, useMutation } from '@apollo/client';

const GET_PRODUCTS = gql`
  query GetProducts($limit: Int, $category: String) {
    products(limit: $limit, category: $category) {
      id
      title
      price
      # другие поля
    }
  }
`;

// Обновление сервисов
class ProductService {
  async getAllProducts(options?: IFilterOptions) {
    const { data } = await apolloClient.query({
      query: GET_PRODUCTS,
      variables: { ...options },
    });
    return data.products;
  }
}
```

## Миграция компонентов

### Переход с Class Components на Functional Components

#### Описание

Все компоненты в проекте уже используют функциональный подход, но если потребуется миграция:

#### Пример миграции

```tsx
// Было (Class Component)
class ProductCard extends Component<IProductCardProps> {
  state = { isHovered: false };

  handleMouseEnter = () => {
    this.setState({ isHovered: true });
  };

  render() {
    const { product } = this.props;
    const { isHovered } = this.state;

    return (
      <div onMouseEnter={this.handleMouseEnter}>
        <h3>{product.title}</h3>
      </div>
    );
  }
}

// Стало (Functional Component)
const ProductCard: React.FC<IProductCardProps> = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <div onMouseEnter={handleMouseEnter}>
      <h3>{product.title}</h3>
    </div>
  );
};
```

## Миграция стилей

### Переход с CSS Modules на Styled Components

#### Описание

Шаги для перехода с CSS Modules на Styled Components.

#### План миграции

1. Установка styled-components

```bash
npm install styled-components
npm install --save-dev @types/styled-components
```

2. Обновление компонентов

```tsx
// Было (CSS Modules)
import styles from './Button.module.css';

const Button = ({ children, variant }) => (
  <button className={`${styles.button} ${styles[variant]}`}>{children}</button>
);

// Стало (Styled Components)
import styled from 'styled-components';

const StyledButton = styled.button<{ variant: string }>`
  background-color: ${props =>
    props.variant === 'primary' ? '#007bff' : '#6c757d'};
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
`;

const Button = ({ children, variant }) => (
  <StyledButton variant={variant}>{children}</StyledButton>
);
```

## Миграция тестов

### Переход с Enzyme на React Testing Library

#### Описание

Проект уже использует React Testing Library, но если потребуется переход:

#### Пример миграции

```tsx
// Было (Enzyme)
import { shallow } from 'enzyme';
import Button from './Button';

const wrapper = shallow(<Button>Click me</Button>);
expect(wrapper.text()).toBe('Click me');

// Стало (React Testing Library)
import { render, screen } from '@testing-library/react';
import Button from './Button';

render(<Button>Click me</Button>);
expect(screen.getByText('Click me')).toBeInTheDocument();
```

## Проверки после миграции

### Функциональные проверки

- Работа всех страниц
- Работа навигации
- Работа фильтров
- Работа поиска
- Работа корзины
- Работа избранного
- Работа добавления/удаления товаров

### Производительность

- Проверка времени загрузки
- Проверка скорости рендеринга
- Проверка использования памяти
- Проверка работы кэширования

### Совместимость

- Работа в разных браузерах
- Работа на мобильных устройствах
- Работа с разными размерами экрана

## Откат изменений

### В случае проблем с миграцией

#### Git стратегия

```bash
# Создание метки перед миграцией
git tag migration-before-[version]

# Откат к предыдущему состоянию
git checkout migration-before-[version]

# Или откат на N коммитов назад
git reset --hard HEAD~N
```

#### Резервное копирование

- Регулярное создание бэкапов важных файлов
- Использование системы контроля версий
- Тестирование миграции в изолированной среде

## Документирование изменений

### Обновление документации

- Обновление README.md
- Обновление ARCHITECTURE.md
- Обновление USAGE_EXAMPLES.md
- Обновление TYPES.md
- Обновление COMPONENTS.md
- Обновление HOOKS.md
- Обновление SERVICES.md
- Обновление PAGES.md
- Обновление API_LAYER.md
- Обновление TESTING.md
- Обновление SECURITY.md
- Обновление PERFORMANCE.md
- Обновление MIGRATION.md

### Changelog

- Создание CHANGELOG.md
- Документирование всех изменений
- Указание версий и дат
- Описание обратной совместимости
