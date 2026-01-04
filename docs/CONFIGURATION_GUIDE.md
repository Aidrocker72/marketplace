# Руководство по конфигурации Marketplace

## Общая информация

Этот документ описывает все параметры конфигурации проекта Marketplace и способы их настройки.

## Переменные окружения

### Основные переменные

#### VITE_API_URL

- **Назначение**: URL для API
- **Тип**: строка
- **Значение по умолчанию**: `https://fakestoreapi.com`
- **Пример**: `VITE_API_URL=https://your-api.com`
- **Описание**: Основной URL для всех API запросов приложения

#### VITE_USE_MOCK_DATA

- **Назначение**: Флаг для принудительного использования mock-данных
- **Тип**: boolean (строка)
- **Значение по умолчанию**: `false`
- **Пример**: `VITE_USE_MOCK_DATA=true`
- **Описание**: Если установлено в `true`, приложение будет использовать mock-данные вместо реальных API запросов

#### NODE_ENV

- **Назначение**: Режим работы приложения
- **Тип**: строка
- **Возможные значения**: `development`, `production`, `test`
- **Пример**: `NODE_ENV=production`
- **Описание**: Определяет режим работы приложения (влияет на логирование, оптимизации и т.д.)

### Дополнительные переменные

#### VITE_DEFAULT_PAGE_SIZE

- **Назначение**: Размер страницы по умолчанию
- **Тип**: число (строка)
- **Значение по умолчанию**: `12`
- **Пример**: `VITE_DEFAULT_PAGE_SIZE=24`
- **Описание**: Количество элементов на странице по умолчанию

#### VITE_API_TIMEOUT

- **Назначение**: Таймаут для API запросов (в миллисекундах)
- **Тип**: число (строка)
- **Значение по умолчанию**: `10000`
- **Пример**: `VITE_API_TIMEOUT=30000`
- **Описание**: Время ожидания ответа от API в миллисекундах

## Файлы конфигурации

### .env файлы

#### .env (production)

```
VITE_API_URL=https://your-production-api.com
VITE_USE_MOCK_DATA=false
NODE_ENV=production
VITE_DEFAULT_PAGE_SIZE=12
VITE_API_TIMEOUT=10000
```

#### .env.development

```
VITE_API_URL=https://fakestoreapi.com
VITE_USE_MOCK_DATA=true
NODE_ENV=development
VITE_DEFAULT_PAGE_SIZE=8
VITE_API_TIMEOUT=15000
```

#### .env.local (локальная конфигурация)

```
VITE_API_URL=http://localhost:3001
VITE_USE_MOCK_DATA=false
NODE_ENV=development
VITE_DEFAULT_PAGE_SIZE=10
VITE_API_TIMEOUT=5000
```

### tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@app/*": ["src/app/*"],
      "@process/*": ["src/process/*"],
      "@entity/*": ["src/entity/*"],
      "@feature/*": ["src/feature/*"],
      "@widget/*": ["src/widget/*"],
      "@pages/*": ["src/pages/*"],
      "@shared/*": ["src/shared/*"],
      "@types": ["src/types"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

#### Основные параметры

- `target`: ES2020 для поддержки современных возможностей
- `jsx`: react-jsx для использования React 18
- `strict`: Включает строгую типизацию
- `baseUrl` и `paths`: Алиасы для импортов
- `skipLibCheck`: Ускоряет компиляцию

### vite.config.ts

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
      '@app': '/src/app',
      '@process': '/src/process',
      '@entity': '/src/entity',
      '@feature': '/src/feature',
      '@widget': '/src/widget',
      '@pages': '/src/pages',
      '@shared': '/src/shared',
      '@types': '/src/types',
    },
  },
  define: {
    'process.env': process.env,
  },
});
```

#### Параметры

- `plugins`: Подключенные Vite плагины
- `alias`: Алиасы для импортов (должны совпадать с tsconfig.json)
- `define`: Определение глобальных переменных

## Конфигурация приложения

### src/app/config/app-config.ts

```ts
import { IAppConfig } from '@shared/lib/types';

export const APP_CONFIG: IAppConfig = {
  apiUrl: import.meta.env.VITE_API_URL || 'https://fakestoreapi.com',
  defaultPageSize: parseInt(import.meta.env.VITE_DEFAULT_PAGE_SIZE || '12', 10),
  useMockData: import.meta.env.VITE_USE_MOCK_DATA === 'true',
  apiTimeout: parseInt(import.meta.env.VITE_API_TIMEOUT || '10000', 10),
};

export const APP_CONSTANTS = {
  STORAGE_KEYS: {
    CART: 'marketplace_cart',
    FAVORITES: 'marketplace_favorites',
    USER_PREFERENCES: 'marketplace_user_preferences',
  },
  CACHE_KEYS: {
    PRODUCTS: 'products_cache',
    CATEGORIES: 'categories_cache',
    PRODUCT_DETAIL: 'product_detail_',
  },
  EVENTS: {
    CART_UPDATED: 'cart_updated',
    FAVORITES_UPDATED: 'favorites_updated',
    USER_LOGIN: 'user_login',
    USER_LOGOUT: 'user_logout',
  },
};
```

## Конфигурация линтинга и форматирования

### .eslintrc.json

```json
{
  "env": {
    "browser": true,
    "es2021": true,
    "node": true
  },
  "extends": [
    "eslint:recommended",
    "@typescript-eslint/recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended"
  ],
  "parser": "@typescript-eslint/parser",
  "parserOptions": {
    "ecmaFeatures": {
      "jsx": true
    },
    "ecmaVersion": 12,
    "sourceType": "module"
  },
  "plugins": ["react", "@typescript-eslint"],
  "settings": {
    "react": {
      "version": "detect"
    }
  },
  "rules": {
    "indent": ["error", 2],
    "linebreak-style": ["error", "unix"],
    "quotes": ["error", "single"],
    "semi": ["error", "always"],
    "@typescript-eslint/no-explicit-any": "warn",
    "@typescript-eslint/no-unused-vars": "error",
    "react/react-in-jsx-scope": "off",
    "react/prop-types": "off",
    "@typescript-eslint/explicit-module-boundary-types": "off",
    "@typescript-eslint/no-empty-interface": "off",
    "@typescript-eslint/no-non-null-assertion": "off"
  }
}
```

#### Правила

- `indent`: 2 пробела
- `quotes`: Одинарные кавычки
- `semi`: Точки с запятой
- `react/react-in-jsx-scope`: Отключен для React 17+

### .prettierrc

```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2,
  "useTabs": false,
  "bracketSpacing": true,
  "arrowParens": "avoid",
  "endOfLine": "lf"
}
```

#### Параметры

- `semi`: Точки с запятой
- `singleQuote`: Одинарные кавычки
- `printWidth`: 80 символов на строку
- `tabWidth`: 2 пробела
- `useTabs`: Пробелы вместо табов
- `bracketSpacing`: Пробелы вокруг скобок объектов

## Конфигурация тестирования

### jest.config.js

```js
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/src'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/index.tsx',
    '!src/main.tsx',
    '!src/app/providers/**/*',
  ],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@app/(.*)$': '<rootDir>/src/app/$1',
    '^@process/(.*)$': '<rootDir>/src/process/$1',
    '^@entity/(.*)$': '<rootDir>/src/entity/$1',
    '^@feature/(.*)$': '<rootDir>/src/feature/$1',
    '^@widget/(.*)$': '<rootDir>/src/widget/$1',
    '^@pages/(.*)$': '<rootDir>/src/pages/$1',
    '^@shared/(.*)$': '<rootDir>/src/shared/$1',
    '^@types$': '<rootDir>/src/types',
  },
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
  testPathIgnorePatterns: ['/node_modules/', '/build/'],
};
```

## Конфигурация безопасности

### .eslintignore

```
node_modules/
dist/
build/
coverage/
*.min.js
*.min.css
```

### .gitignore

```
# Dependencies
node_modules/

# Build outputs
dist/
build/
*.min.js
*.min.css

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Coverage directory used by tools like istanbul
coverage/
*.lcov

# TypeScript cache
*.tsbuildinfo

# Editor
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db
```

## CI/CD конфигурация

### GitHub Actions (.github/workflows/test.yml)

```yaml
name: Test Suite

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest

    strategy:
      matrix:
        node-version: [18.x]

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js ${{ matrix.node-version }}
        uses: actions/setup-node@v3
        with:
          node-version: ${{ matrix.node-version }}
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Type check
        run: npm run type-check

      - name: Lint
        run: npm run lint

      - name: Test
        run: npm run test -- --ci --coverage

      - name: Build
        run: npm run build
        env:
          NODE_ENV: production
          VITE_USE_MOCK_DATA: true
```

## Docker конфигурация

### Dockerfile

```dockerfile
FROM node:18-alpine AS build

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### docker-compose.yml

```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - '80:80'
    environment:
      - NODE_ENV=production
      - VITE_API_URL=https://your-api.com
      - VITE_USE_MOCK_DATA=false
    restart: unless-stopped
```

## Проверка конфигурации

### Валидация

- Проверка переменных окружения при запуске
- Валидация типов при сборке
- Проверка линтинга перед коммитом
- Тестирование конфигураций в CI

### Тестирование

```bash
# Проверка типов
npm run type-check

# Линтинг
npm run lint

# Тесты
npm run test

# Сборка
npm run build
```

## Рекомендации по конфигурации

### 1. Безопасность

- Не хранить чувствительные данные в Git
- Использовать .env.local для секретов
- Проверять переменные окружения на этапе запуска

### 2. Производительность

- Оптимизировать параметры сборки для production
- Использовать правильные настройки кэширования
- Настроить compression и minification

### 3. Поддерживаемость

- Документировать все переменные окружения
- Использовать осмысленные названия
- Регулярно обновлять конфигурации
- Проверять совместимость версий
