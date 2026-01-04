# Marketplace - Pet-проект уровня Middle/Middle+

Pet-проект интернет-магазина, реализованный с использованием современных технологий и архитектурных подходов уровня Middle/Middle+.

## Особенности

- **Feature-Sliced Architecture (FSD)** - модульная архитектура с четким разделением ответственности
- **Полная типизация** - TypeScript для статической проверки типов
- **Управление состоянием** - Zustand для глобального состояния
- **Маршрутизация** - React Router 6 для навигации
- **Атомарные компоненты** - переиспользуемые UI компоненты
- **Кастомные хуки** - вынесенная бизнес-логика
- **Сервисы** - слой бизнес-логики и работы с API
- **Поддержка мок-данных** - возможность работы без backend

## Архитектура

Проект построен по архитектурному подходу Feature-Sliced Design:

```
┌─────────────────────────────────────────────────────────┐
│                        app/                            │ ← Входная точка приложения
├─────────────────────────────────────────────────────────┤
│                      process/                          │ ← Бизнес-процессы (cart, favorites)
├─────────────────────────────────────────────────────────┤
│                      entity/                           │ ← Бизнес-сущности (product, user, category)
├─────────────────────────────────────────────────────────┤
│                     feature/                           │ ← Фичи, соединяющие сущности
├─────────────────────────────────────────────────────────┤
│                      widget/                           │ ← Композиционные виджеты
├─────────────────────────────────────────────────────────┤
│                       pages/                           │ ← Страницы приложения
├─────────────────────────────────────────────────────────┤
│                      shared/                           │ ← Переиспользуемые слои
└─────────────────────────────────────────────────────────┘
```

## Установка

```bash
# Установка зависимостей
npm install

# Запуск в режиме разработки
npm run dev

# Сборка проекта
npm run build
```

## Документация

Полная документация проекта находится в директории [docs/](./docs/):

- [ARCHITECTURE.md](./docs/ARCHITECTURE.md) - архитектурные решения
- [COMPONENTS.md](./docs/COMPONENTS.md) - документация по UI компонентам
- [HOOKS.md](./docs/HOOKS.md) - документация по хукам
- [SERVICES.md](./docs/SERVICES.md) - документация по сервисам
- [PAGES.md](./docs/PAGES.md) - документация по страницам
- [API_LAYER.md](./docs/API_LAYER.md) - документация по API слою
- [TESTING.md](./docs/TESTING.md) - документация по тестированию
- [CONFIGURATION.md](./docs/CONFIGURATION.md) - конфигурация проекта
- [CODING_PRACTICES.md](./docs/CODING_PRACTICES.md) - практики кодирования
- [DESIGN_PATTERNS.md](./docs/DESIGN_PATTERNS.md) - паттерны проектирования
- [LAYER_PRACTICES.md](./docs/LAYER_PRACTICES.md) - практики для слоев
- [TYPE_DEFINITIONS.md](./docs/TYPE_DEFINITIONS.md) - определения типов
- [DEVELOPMENT_PROCESS.md](./docs/DEVELOPMENT_PROCESS.md) - процесс разработки
- [DEPLOYMENT.md](./docs/DEPLOYMENT.md) - инструкции по деплою
- [SECURITY.md](./docs/SECURITY.md) - безопасность
- [PERFORMANCE.md](./docs/PERFORMANCE.md) - производительность
- [DEPENDENCIES.md](./docs/DEPENDENCIES.md) - зависимости
- [ENVIRONMENT_VARIABLES.md](./docs/ENVIRONMENT_VARIABLES.md) - переменные окружения
- [SCRIPTS_AND_COMMANDS.md](./docs/SCRIPTS_AND_COMMANDS.md) - скрипты и команды
- [FUTURE_IMPROVEMENTS.md](./docs/FUTURE_IMPROVEMENTS.md) - возможные улучшения
- [FINAL_ARCHITECTURE_SUMMARY.md](./docs/FINAL_ARCHITECTURE_SUMMARY.md) - финальное архитектурное резюме
- [ARCHITECTURE_PATTERNS.md](./docs/ARCHITECTURE_PATTERNS.md) - архитектурные паттерны
- [USAGE_EXAMPLES.md](./docs/USAGE_EXAMPLES.md) - примеры использования
- [TEST_COVERAGE.md](./docs/TEST_COVERAGE.md) - тестовое покрытие
- [MIGRATION.md](./docs/MIGRATION.md) - миграции
- [DOCUMENTATION.md](./docs/DOCUMENTATION.md) - общая документация
- [LAYER_PRACTICES.md](./docs/LAYER_PRACTICES.md) - практики для слоев
- [PROJECT_STRUCTURE.md](./docs/PROJECT_STRUCTURE.md) - структура проекта
- [PROJECT_OVERVIEW.md](./docs/PROJECT_OVERVIEW.md) - обзор проекта
- [FINAL_CHANGES_SUMMARY.md](./docs/FINAL_CHANGES_SUMMARY.md) - резюме изменений
- [ARCHITECTURE_DECISIONS_RECORD.md](./docs/ARCHITECTURE_DECISIONS_RECORD.md) - архитектурные решения
- [CONFIGURATION_GUIDE.md](./docs/CONFIGURATION_GUIDE.md) - руководство по конфигурации
- [DESIGN_PATTERNS.md](./docs/DESIGN_PATTERNS.md) - паттерны проектирования
- [CODING_PRACTICES.md](./docs/CODING_PRACTICES.md) - практики кодирования
- [TYPE_DEFINITIONS.md](./docs/TYPE_DEFINITIONS.md) - определения типов
- [DEVELOPMENT_PROCESS.md](./docs/DEVELOPMENT_PROCESS.md) - процесс разработки
- [SCRIPTS_AND_COMMANDS.md](./docs/SCRIPTS_AND_COMMANDS.md) - скрипты и команды
- [FUTURE_IMPROVEMENTS.md](./docs/FUTURE_IMPROVEMENTS.md) - возможные улучшения
- [PERFORMANCE.md](./docs/PERFORMANCE.md) - производительность
- [TESTING.md](./docs/TESTING.md) - тестирование
- [SECURITY.md](./docs/SECURITY.md) - безопасность
- [DEPLOYMENT.md](./docs/DEPLOYMENT.md) - деплой
- [DEPENDENCIES.md](./docs/DEPENDENCIES.md) - зависимости
- [ENVIRONMENT_VARIABLES.md](./docs/ENVIRONMENT_VARIABLES.md) - переменные окружения
  > > > > > > > REPLACE
