# Архитектура проекта

## Обзор

Проект **Image Hosting Service** — это веб-приложение для организации и хранения изображений в виде альбомов. На этапе каркаса реализована базовая структура с работающей навигацией, mock-данными и полноценным UI. 

## Структура
### 1.1. Структура папок apps/client/
```text
apps/client/
├── src/
│ ├── data/ # Mock-данные приложения
│ │ └── mockData.ts # Альбомы и изображения
│ ├── pages/ # Страницы приложения
│ │ ├── HomePage.tsx # Список альбомов
│ │ ├── AlbumPage.tsx # Галерея изображений альбома
│ │ └── UploadPage.tsx # Страница загрузки (заглушка)
│ ├── App.tsx # Корневой компонент с роутером
│ ├── App.test.tsx # Тесты корневого компонента
│ ├── main.tsx # Точка входа (рендер в DOM)
│ ├── setupTests.ts # Настройка тестового окружения
│ └── index.css # Глобальные стили
├── index.html # HTML-шаблон Vite
├── vite.config.ts # Конфигурация Vite (алиас @image-host/ui)
├── tsconfig.json # Конфигурация TypeScript (client)
├── tsconfig.node.json # Конфигурация TypeScript (для Vite-конфига)
├── jest.config.cjs # Конфигурация Jest
├── eslint.config.js # Конфигурация ESLint
└── package.json # Зависимости клиента
```

### 1.2. Структура папок apps/server/
```text
apps/server/
├── src/
│ ├── index.ts # Точка входа (запуск Express-сервера)
│ └── index.test.ts # Тесты сервера
├── tsconfig.json # Конфигурация TypeScript
├── jest.config.cjs # Конфигурация Jest
├── eslint.config.js # Конфигурация ESLint
└── package.json # Зависимости сервера
```

### 1.3. Структура папок packages/ui/
```text
packages/ui/
├── src/
│ ├── components/ # UI-компоненты
│ │ ├── AlbumCard.tsx # Карточка альбома с обложкой и счётчиком
│ │ ├── AlbumCard.test.tsx
│ │ ├── Button.tsx # Кнопка с состояниями disabled/onClick
│ │ ├── Button.test.tsx
│ │ ├── FileUpload.tsx # Зона выбора файла
│ │ ├── FileUpload.test.tsx
│ │ ├── Header.tsx # Шапка приложения
│ │ ├── Header.test.tsx
│ │ ├── ImageCard.tsx # Карточка изображения с заголовком
│ │ ├── ImageCard.test.tsx
│ │ ├── Input.tsx # Текстовое поле с label и placeholder
│ │ ├── Input.test.tsx
│ │ ├── Select.tsx # Выпадающий список
│ │ └── Select.test.tsx
│ ├── index.ts # Публичный API библиотеки (barrel export)
│ └── setupTests.ts # Настройка тестового окружения
├── tsconfig.json # Конфигурация TypeScript
├── jest.config.cjs # Конфигурация Jest
├── eslint.config.js # Конфигурация ESLint
└── package.json # Зависимости UI-библиотеки
```

### Корень репозитория
```text
image-hosting-service/
├── apps/ # Приложения (client, server)
├── packages/ # Переиспользуемые пакеты (ui)
├── docs/ # Скриншоты и дополнительная документация
├── .gitignore
├── architecture.md # Архитектура проекта (этот файл)
├── mvp.md # Функциональные требования к MVP
├── package.json # Корневой package.json с workspaces
├── package-lock.json # Lock-файл зависимостей
└── README.md # Главный README
```

## Технологический стек

| Категория | Технология | Версия | Назначение |
|---|---|---|---|
| **UI-фреймворк** | React | 19.3.1 | Построение пользовательского интерфейса |
| **Маршрутизация** | React Router | 7.18.7 | Клиентская навигация (SPA) |
| **Сборка клиента** | Vite | 7.3.8 | Быстрая dev-сборка и бандлинг |
| **Сервер** | Express | 4.22.3 | REST API (подготовка к MVP) |
| **Типизация** | TypeScript | 5.9.3 | Строгая типизация во всех проектах |
| **Тестирование** | Jest 30.5.2 + ts-jest 29.4.15 + @testing-library/react 16.3.3 | — | Юнит-тесты с покрытием ≥ 70% |
| **Линтинг** | ESLint 9.39.5 + typescript-eslint 8.74.0 | — | Контроль качества кода |
| **Стилизация** | CSS (обычный) | — | Глобальные стили и классы компонентов |

## Компоненты библиотеки `@image-host/ui`

Библиотека содержит переиспользуемые UI-компоненты с полной типизацией и тестовым покрытием:

| Компонент | Назначение |
|---|---|
| `Button` | Кнопка с поддержкой состояний `disabled`, `onClick` |
| `Header` | Шапка приложения с логотипом и слотом для навигации |
| `Input` | Текстовое поле с label и поддержкой placeholder |
| `Select` | Выпадающий список с вариантами |
| `FileUpload` | Зона выбора файла (input type="file") |
| `ImageCard` | Карточка изображения с опциональным заголовком |
| `AlbumCard` | Карточка альбома с обложкой и счётчиком изображений |

Каждый компонент покрыт юнит-тестами. Общее покрытие библиотеки: **Statements 97%**, **Branches 89%**, **Functions 93%**, **Lines 96%**.

## Страницы клиента (`apps/client`)

| Страница | Файл | Описание |
|---|---|---|
| Главная | `HomePage.tsx` | Список альбомов + форма создания нового альбома |
| Альбом | `AlbumPage.tsx` | Галерея изображений выбранного альбома |
| Загрузка | `UploadPage.tsx` | Форма загрузки изображения с выбором альбома |
| Просмотр | `ImageViewerPage.tsx` | Полноразмерный предпросмотр изображения |

## Структура роутинга
### Маршруты

| Маршрут | Страница | Описание |
|---|---|---|
| `/` | `HomePage` | Список всех альбомов |
| `/album/:id` | `AlbumPage` | Изображения конкретного альбома |
| `/upload` | `UploadPage` | Форма загрузки нового изображения |
| `/image/:id` | `ImageViewerPage` | Просмотр изображения в полном размере |
| `*` | `NotFoundPage` | Страница 404 для несуществующих маршрутов |

### Вложенность маршрутов

Маршруты организованы через вложенную структуру с общим лейаутом:

```tsx
<div className="app">
  <Header title="Image Hosting" onLogoClick={() => navigate('/')}>
    <Link to="/">Альбомы</Link>
    <Link to="/upload">Загрузить</Link>
  </Header>
  <main className="app__content">
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/album/:id" element={<AlbumPage />} />
      <Route path="/upload" element={<UploadPage />} />
      <Route path="/image/:id" element={<ImageViewerPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </main>
</div>
```

## Взаимодействие проектов

- **`apps/client`** импортирует компоненты из **`@image-host/ui`** через workspace-зависимость (`"@image-host/ui": "*"` в `package.json`).
- **`packages/ui`** объявляет React 19 как `peerDependency`, что гарантирует единую версию React во всём приложении.
- **`apps/server`** в текущей версии является заготовкой для будущего API (health-check endpoint `/api/health`).

## Хранение данных

На этапе каркаса все данные хранятся **в памяти клиента** в файле `apps/client/src/data/mockData.ts`:

- `albums: Album[]` — список альбомов с изображениями
- `getAlbumById(id)` — получение альбома по ID
- `getImagesByAlbumId(albumId)` — получение изображений альбома

Подключение к серверному API и базе данных запланировано в следующих итерациях MVP.

## Тестирование

- **Фреймворк**: Jest + ts-jest
- **Среда**: `jsdom` для клиентских тестов, `node` для серверных
- **Утилиты**: `@testing-library/react` для рендеринга компонентов
- **Требование**: покрытие библиотеки `@image-host/ui` — **не менее 70%** по всем метрикам (statements, branches, functions, lines)

## Сборка

| Команда | Описание |
|---|---|
| `npm run build` | Сборка всех проектов (UI → Client → Server) |
| `npm run dev` | Запуск dev-серверов для client и server |
| `npm run lint` | Проверка кода ESLint (без предупреждений и ошибок) |
| `npm run test` | Запуск всех тестов с отчётом о покрытии |

## Конфигурация TypeScript

Во всех проектах включены строгие настройки:
- `strict: true`
- `noImplicitAny: true`
- `skipLibCheck: true`

Использование `any`, `var`, в исходном коде **запрещено**.