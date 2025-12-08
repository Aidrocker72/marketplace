# Деплой проекта Marketplace

## Подготовка к деплою

Перед деплоем убедитесь, что:

1. Все зависимости установлены:
```bash
npm install
```

2. Проект успешно собирается:
```bash
npm run build
```

3. Все тесты проходят (если они есть):
```bash
npm run test
```

## CI/CD Pipeline

### GitHub Actions (рекомендуемый способ)

Создайте файл `.github/workflows/deploy.yml`:

```yaml
name: Deploy Marketplace

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v2

    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'

    - name: Install dependencies
      run: npm install

    - name: Build project
      run: npm run build
      env:
        NODE_ENV: production

    - name: Deploy to server
      uses: appleboy/scp-action@v0.1.4
      with:
        host: ${{ secrets.HOST }}
        username: ${{ secrets.USERNAME }}
        key: ${{ secrets.KEY }}
        source: "dist/*"
        target: "/var/www/marketplace"
```

## Деплой на Vercel

1. Установите CLI инструмент:
```bash
npm i -g vercel
```

2. Залогиньтесь:
```bash
vercel login
```

3. Деплой:
```bash
vercel --prod
```

## Деплой на Netlify

1. Установите CLI инструмент:
```bash
npm i -g netlify-cli
```

2. Залогиньтесь:
```bash
netlify login
```

3. Деплой:
```bash
netlify deploy --prod
```

## Деплой на собственный сервер

### С использованием Nginx

1. Соберите проект:
```bash
npm run build
```

2. Скопируйте содержимое папки `dist` на сервер:
```bash
scp -r dist/* user@your-server:/var/www/marketplace
```

3. Настройте Nginx:

Создайте файл `/etc/nginx/sites-available/marketplace`:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    root /var/www/marketplace;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://backend-server;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

4. Включите сайт:
```bash
sudo ln -s /etc/nginx/sites-available/marketplace /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### С использованием Apache

1. Соберите проект:
```bash
npm run build
```

2. Скопируйте содержимое папки `dist` в корневую директорию Apache:
```bash
sudo cp -r dist/* /var/www/html/marketplace/
```

3. Создайте файл `.htaccess` в корневой директории:

```
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]
```

## Environment Variables

Для деплоя на продакшн убедитесь, что заданы необходимые переменные окружения:

- `API_URL` - URL для API
- `NODE_ENV` - `production` для продакшн окружения

## SSL сертификат

Для безопасного соединения рекомендуется установить SSL сертификат:

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

## Мониторинг и логирование

Для мониторинга производительности и логирования ошибок рекомендуется использовать:

- Sentry для отслеживания ошибок
- Google Analytics для аналитики
- LogRocket для отладки пользовательских сессий