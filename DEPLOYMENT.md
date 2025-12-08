# Деплой и CI/CD для проекта Marketplace

## Общая информация

Этот документ описывает процессы деплоя приложения и настройку CI/CD пайплайнов. Проект готов к деплою на различные платформы и окружения.

## Подготовка к деплою

### Проверка перед деплоем

```bash
# Убедиться, что все зависимости установлены
npm install

# Проверить типизацию
npm run type-check

# Запустить линтер
npm run lint

# Запустить тесты
npm run test

# Собрать проект
npm run build
```

### Переменные окружения

Создайте файл `.env.production` для продакшена:

```
API_URL=https://your-production-api.com
NODE_ENV=production
```

## Локальный деплой

### Сборка проекта

```bash
npm run build
```

### Запуск продакшен сервера

```bash
npm run serve
```

## Деплой на Vercel

### Установка CLI

```bash
npm i -g vercel
```

### Логин

```bash
vercel login
```

### Деплой

```bash
# Деплой в стейджинг
vercel --env NODE_ENV=staging

# Деплой в продакшен
vercel --prod --env NODE_ENV=production
```

### Конфигурация Vercel (vercel.json)

```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/[^.]+",
      "dest": "/",
      "status": 200
    }
  ],
  "env": {
    "NODE_ENV": "production"
  }
}
```

## Деплой на Netlify

### Установка CLI

```bash
npm i -g netlify-cli
```

### Логин

```bash
netlify login
```

### Деплой

```bash
# Деплой из локальной директории
netlify deploy --prod

# Или деплой с указанием папки
netlify deploy --dir=dist --prod
```

### Конфигурация Netlify (\_redirects)

Создайте файл `public/_redirects`:

```
/* /index.html 200
```

## Деплой на GitHub Pages

### Установка gh-pages

```bash
npm install --save-dev gh-pages
```

### Обновление package.json

```json
{
  "homepage": "https://yourusername.github.io/repository-name",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

### Деплой

```bash
npm run deploy
```

## Деплой на собственный сервер

### Nginx конфигурация

Создайте файл `/etc/nginx/sites-available/marketplace`:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    root /var/www/marketplace/dist;
    index index.html;

    # Отключение кэширования для SPA
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API проксирование (если backend на том же сервере)
    location /api {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Заголовки безопасности
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
}
```

### Установка и запуск

```bash
# Включить сайт
sudo ln -s /etc/nginx/sites-available/marketplace /etc/nginx/sites-enabled/

# Проверить конфигурацию
sudo nginx -t

# Перезапустить Nginx
sudo systemctl reload nginx
```

## Docker деплой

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
    restart: unless-stopped
```

### Запуск

```bash
# Сборка и запуск
docker-compose up -d

# Или сборка отдельно
docker build -t marketplace-app .
docker run -d -p 80:80 --name marketplace marketplace-app
```

## CI/CD с GitHub Actions

### Конфигурация (`.github/workflows/deploy.yml`)

```yaml
name: Deploy Marketplace

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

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

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build project
        run: npm run build
        env:
          NODE_ENV: production

      - name: Deploy to production
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

### Конфигурация для Vercel

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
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

      - name: Build project
        run: npm run build
        env:
          NODE_ENV: production

      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
          working-directory: ./
```

## CI/CD с GitLab CI

### Конфигурация (.gitlab-ci.yml)

```yaml
stages:
  - test
  - build
  - deploy

variables:
  NODE_VERSION: '18'

before_script:
  - apt-get update -qq && apt-get install -y -qq git curl
  - curl -fsSL https://deb.nodesource.com/setup_$NODE_VERSION.x | bash -
  - apt-get install -y nodejs

test:
  stage: test
  script:
    - npm ci
    - npm run type-check
    - npm run lint
    - npm run test -- --ci --coverage
  artifacts:
    reports:
      coverage: coverage/lcov.info
    expire_in: 1 day

build:
  stage: build
  script:
    - npm ci
    - npm run build
  artifacts:
    paths:
      - dist/
    expire_in: 1 week

deploy_staging:
  stage: deploy
  script:
    - echo "Deploying to staging..."
    - rsync -avz dist/ user@staging-server:/var/www/marketplace-staging/
  only:
    - develop
  when: manual

deploy_production:
  stage: deploy
  script:
    - echo "Deploying to production..."
    - rsync -avz dist/ user@production-server:/var/www/marketplace/
  only:
    - main
  when: manual
```

## Мониторинг и логирование

### Логирование ошибок

```ts
// app/utils/error-handler.ts
class ErrorHandler {
  static logError(error: Error, info?: any) {
    // Отправка ошибки в сервис мониторинга
    console.error('Error caught:', error, info);

    // В реальном приложении:
    // Sentry.captureException(error, { extra: info });
  }
}

// Использование в компонентах
const ErrorBoundary = ({ children }) => {
  const handleError = (error: Error, errorInfo: any) => {
    ErrorHandler.logError(error, errorInfo);
  };

  return <ErrorBoundary onError={handleError}>{children}</ErrorBoundary>;
};
```

### Метрики производительности

```ts
// app/utils/performance-monitor.ts
class PerformanceMonitor {
  static measureNavigation() {
    if ('performance' in window) {
      window.addEventListener('load', () => {
        const perfData = performance.getEntriesByType('navigation')[0];
        console.log(
          'Page load time:',
          perfData.loadEventEnd - perfData.fetchStart
        );
      });
    }
  }
}
```

## Rollback стратегия

### Стратегии отката

1. **Git tag rollback**: откат к предыдущему тегу
2. **Docker image rollback**: использование предыдущего образа
3. **Database migration rollback**: откат миграций базы данных

### Автоматический откат

```yaml
# GitHub Actions с автоматическим откатом
deploy_with_rollback:
  runs-on: ubuntu-latest

  steps:
    - name: Deploy
      id: deploy
      run: |
        # Выполнить деплой
        DEPLOY_RESULT=$(deploy-script.sh)
        echo "result=$DEPLOY_RESULT" >> $GITHUB_OUTPUT

    - name: Rollback on failure
      if: failure() || steps.deploy.outputs.result == 'failure'
      run: |
        # Выполнить откат
        rollback-script.sh
```

## Безопасность деплоя

### Проверки безопасности

```bash
# Аудит зависимостей
npm audit

# Проверка уязвимостей
npm audit --audit-level high

# Исправление уязвимостей
npm audit fix
```

### Защита секретов

- Использование GitHub Secrets
- Использование encrypted variables в GitLab CI
- Не хранить секреты в коде
- Использование .env.example вместо .env

## Оптимизация загрузки

### Preload критических ресурсов

```html
<!-- index.html -->
<link
  rel="preload"
  href="/fonts/main.woff2"
  as="font"
  type="font/woff2"
  crossorigin
/>
<link rel="preload" href="/css/main.css" as="style" />
<link rel="preload" href="/js/main.js" as="script" />
```

### Lazy loading

```ts
// routes.tsx
const ProductPage = lazy(() => import('./pages/product/ui'));
const CartPage = lazy(() => import('./pages/cart/ui'));
```

## Мониторинг производительности

### Web Vitals

```ts
// app/utils/web-vitals.ts
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

const sendToAnalytics = ({ name, value }) => {
  // Отправка метрики в аналитику
  gtag('event', name, { value });
};

getCLS(sendToAnalytics);
getFID(sendToAnalytics);
getFCP(sendToAnalytics);
getLCP(sendToAnalytics);
getTTFB(sendToAnalytics);
```

## Checklist деплоя

### Перед деплоем

- [ ] Все тесты проходят
- [ ] Код прошел линтинг
- [ ] Типы проверены
- [ ] Сборка прошла успешно
- [ ] Нет конфликта зависимостей
- [ ] Обновлены переменные окружения
- [ ] Обновлена документация

### После деплоя

- [ ] Приложение доступно
- [ ] Все страницы работают
- [ ] API запросы работают
- [ ] Нет ошибок в консоли
- [ ] Производительность в норме
- [ ] Все ссылки работают
- [ ] Мобильная версия работает
