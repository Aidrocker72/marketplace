# Конфигурация проекта Marketplace

## Общая информация

Этот документ описывает все конфигурационные файлы проекта, их назначение, параметры и способы настройки.

## Основные конфигурационные файлы

### package.json

```json
{
  "name": "marketplace",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.8.1",
    "typescript": "^4.9.5",
    "zustand": "^4.3.6"
  },
  "devDependencies": {
    "@types/node": "^18.19.130",
    "@types/react": "^18.3.27",
    "@types/react-dom": "^18.3.7",
    "@vitejs/plugin-react": "^3.1.0",
    "vite": "^4.5.14",
    "@typescript-eslint/eslint-plugin": "^5.57.1",
    "@typescript-eslint/parser": "^5.57.1",
    "eslint": "^8.38.0",
    "eslint-plugin-react": "^7.32.2",
    "eslint-plugin-react-hooks": "^4.6.0",
    "prettier": "^2.8.7"
  },
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "serve": "vite preview",
    "lint": "eslint src --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "preview": "vite preview",
    "type-check": "tsc --noEmit",
    "format": "prettier --write src/**/*.{ts,tsx,css,md}",
    "lint-fix": "eslint src --ext ts,tsx --fix"
  }
}
```

#### Назначение

- Управление зависимостями проекта
- Определение скриптов сборки и разработки
- Метаданные проекта

#### Ключевые параметры

- `name`: Имя проекта
- `version`: Версия проекта
- `dependencies`: Production зависимости
- `devDependencies`: Development зависимости
- `scripts`: Команды для запуска и сборки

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

#### Назначение

- Конфигурация TypeScript компилятора
- Определение алиасов для импортов
- Настройка проверок типов

#### Ключевые параметры

- `target`: Версия JavaScript для компиляции
- `jsx`: Режим обработки JSX
- `strict`: Включить строгую проверку типов
- `baseUrl` и `paths`: Алиасы для импортов
- `skipLibCheck`: Пропускать проверку типов в node_modules

### tsconfig.node.json

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

#### Назначение

- Конфигурация TypeScript для Node.js окружения
- Используется для компиляции конфигурационных файлов

#### Ключевые параметры

- `composite`: Включить композитные проекты
- `moduleResolution`: Стратегия разрешения модулей
- `allowSyntheticDefaultImports`: Позволить default импорты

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
});
```

#### Назначение

- Конфигурация Vite сборки
- Настройка плагинов
- Определение алиасов для импортов

#### Ключевые параметры

- `plugins`: Список используемых плагинов
- `resolve.alias`: Алиасы для импортов (должны совпадать с tsconfig.json)
- `define`: Определение глобальных переменных

## Файлы конфигурации инструментов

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

#### Назначение

- Конфигурация ESLint для проверки кода
- Определение правил стилистического оформления
- Настройка проверок безопасности и качества кода

#### Ключевые параметры

- `env`: Определение окружений
- `extends`: Базовые конфигурации для расширения
- `parser`: Парсер для TypeScript
- `rules`: Конкретные правила проверки кода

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

#### Назначение

- Конфигурация Prettier для форматирования кода
- Определение стилистических правил

#### Ключевые параметры

- `semi`: Использование точек с запятой
- `singleQuote`: Использование одинарных кавычек
- `printWidth`: Максимальная ширина строки
- `tabWidth`: Ширина табуляции
- `trailingComma`: Поставки запятой в конце

## Конфигурация приложения

### src/app/config/app-config.ts

```ts
import { IAppConfig } from '@shared/lib/types';

export const APP_CONFIG: IAppConfig = {
  apiUrl: process.env.API_URL || 'https://fakestoreapi.com',
  defaultPageSize: 12,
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

#### Назначение

- Глобальные настройки приложения
- Конфигурация API
- Константы приложения

#### Ключевые параметры

- `apiUrl`: Базовый URL для API запросов
- `defaultPageSize`: Размер страницы по умолчанию
- `STORAGE_KEYS`: Ключи для localStorage
- `CACHE_KEYS`: Ключи для кэширования
- `EVENTS`: Названия событий приложения

## Переменные окружения

### .env (пример)

```
# API Configuration
API_URL=https://your-api.com
API_TIMEOUT=10000

# Application Configuration
NODE_ENV=development
PORT=3000

# Third-party services
SENTRY_DSN=https://your-sentry-dsn
ANALYTICS_ID=UA-XXXXXXXX-X

# Feature flags
ENABLE_CART=true
ENABLE_REVIEWS=true
ENABLE_SEARCH=true
```

#### Назначение

- Конфигурация через переменные окружения
- Разные настройки для разных окружений

#### Ключевые переменные

- `API_URL`: URL для API
- `NODE_ENV`: Режим работы (development/production)
- `SENTRY_DSN`: DSN для Sentry (если используется)
- `ENABLE_*`: Feature flags для включения/отключения фич

### .env.example

```
# This file documents the environment variables required by the application
# Copy this file to .env and fill in the values

# API Configuration
API_URL=https://fakestoreapi.com

# Application Configuration
NODE_ENV=development
PORT=3000

# Feature flags
ENABLE_CART=true
ENABLE_REVIEWS=true
ENABLE_SEARCH=true
```

#### Назначение

- Документация для переменных окружения
- Шаблон для создания .env файла

## Конфигурация тестирования

### jest.config.js (если используется)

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

#### Назначение

- Конфигурация Jest для тестирования
- Настройка окружения и алиасов
- Определение путей игнорирования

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

#### Назначение

- Файлы и директории, игнорируемые ESLint
- Исключение файлов сборки и зависимостей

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

# Runtime data
pids
*.pid
*.seed
*.pid.lock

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

#### Назначение

- Файлы и директории, игнорируемые Git
- Защита чувствительных данных

## CI/CD конфигурация

### .github/workflows/test.yml (пример)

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
```

#### Назначение

- Конфигурация CI/CD пайплайна
- Автоматические проверки при пуше и PR

## Конфигурация Docker (если используется)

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

#### Назначение

- Определение Docker образа приложения
- Сборка и запуск в контейнере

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
    restart: unless-stopped
```

#### Назначение

- Определение сервисов Docker Compose
- Конфигурация окружения и портов

## Рекомендации по управлению конфигурацией

### 1. Версионирование

- Все конфигурационные файлы хранятся в Git
- Использование семантического версионирования
- Документирование изменений в CHANGELOG.md

### 2. Безопасность

- Чувствительные данные не хранятся в Git
- Использование .env файлов для секретов
- Регулярная проверка на утечки токенов

### 3. Обновление

- Регулярные обновления зависимостей
- Тестирование конфигураций после изменений
- Постепенное обновление major версий

### 4. Документирование

- Все параметры должны быть задокументированы
- Примеры использования для каждого параметра
- Описание зависимостей между параметрами

### 5. Проверки

- Автоматические проверки формата конфигов
- Проверка на ошибки синтаксиса
- Валидация значений параметров
