# Документация по UI компонентам

## Общая информация

Все UI компоненты реализованы в атомарной архитектуре и находятся в директории `src/shared/ui/`. Каждый компонент имеет свою поддиректорию с файлами `ui.tsx` и `*.css`.

## Button

### Описание

Кнопка с различными вариантами отображения и размерами.

### Использование

```tsx
import { Button } from '@shared/ui';

<Button variant="primary" size="medium" onClick={handleClick}>
  Нажми меня
</Button>;
```

### Свойства

- `variant`: 'primary' | 'secondary' | 'danger' | 'success'
- `size`: 'small' | 'medium' | 'large'
- `isLoading`: boolean - показывает индикатор загрузки
- `fullWidth`: boolean - растягивает кнопку на всю ширину
- `disabled`: boolean - делает кнопку неактивной

## Input

### Описание

Поле ввода с поддержкой лейблов, ошибок и вспомогательного текста.

### Использование

```tsx
import { Input } from '@shared/ui';

<Input
  label="Имя"
  placeholder="Введите ваше имя"
  error={error}
  helperText="Поле обязательно для заполнения"
/>;
```

### Свойства

- `label`: string - текст лейбла
- `error`: string - текст ошибки
- `helperText`: string - вспомогательный текст
- `fullWidth`: boolean - растягивает инпут на всю ширину
- `startAdornment`: ReactNode - элемент перед инпутом
- `endAdornment`: ReactNode - элемент после инпута

## Card

### Описание

Карточка для отображения контента с возможностью разделения на заголовок, медиа, контент и действия.

### Использование

```tsx
import {
  Card,
  CardHeader,
  CardMedia,
  CardContent,
  CardActions,
} from '@shared/ui';

<Card>
  <CardMedia src="/image.jpg" alt="Описание" />
  <CardHeader title="Заголовок" subtitle="Подзаголовок" />
  <CardContent>Содержимое карточки</CardContent>
  <CardActions>
    <Button>Действие</Button>
  </CardActions>
</Card>;
```

### Свойства

- `variant`: 'elevated' | 'outlined' | 'filled' - стиль карточки
- `onClick`: функция - обработчик клика

## Badge

### Описание

Бейдж для отображения количества или статуса.

### Использование

```tsx
import { Badge } from '@shared/ui';

<Badge count={5} variant="primary">Уведомления</Badge>
<Badge dot={true} variant="danger">Новое</Badge>
```

### Свойства

- `variant`: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info'
- `size`: 'small' | 'medium' | 'large'
- `dot`: boolean - отображает точку вместо числа
- `count`: number - количество для отображения
- `maxCount`: number - максимальное количество (отображается как "maxCount+")

## Container

### Описание

Контейнер для центрирования и ограничения ширины контента.

### Использование

```tsx
import { Container } from '@shared/ui';

<Container maxWidth="lg">
  <div>Контент</div>
</Container>;
```

### Свойства

- `maxWidth`: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false - максимальная ширина
- `fixed`: boolean - фиксированная ширина
- `disableGutters`: boolean - убирает отступы

## Loader

### Описание

Индикатор загрузки с различными вариантами отображения.

### Использование

```tsx
import { Loader } from '@shared/ui';

<Loader size="medium" variant="spinner" />
<Loader loading={isLoading}>
  <div>Контент, который будет показан после загрузки</div>
</Loader>
```

### Свойства

- `size`: 'small' | 'medium' | 'large' - размер индикатора
- `variant`: 'spinner' | 'dots' | 'bar' - стиль индикатора
- `loading`: boolean - состояние загрузки
