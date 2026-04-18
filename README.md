# Ecom-test

Небольшое SPA на `React + Vite` с:
- списком товаров,
- поиском по названию,
- пагинацией,
- модальным окном с деталями товара.

Данные берутся из `json-server` (`db.json`).

## Требования

- `Node.js` 18+ (рекомендуется 20+)
- `npm`

## Установка

```bash
npm install
```

## Запуск в dev-режиме

Нужно запустить **2 процесса** в разных терминалах.

1. API (json-server):

```bash
npm run server
```

Сервер поднимется на:
- `http://localhost:3001`

2. Frontend (Vite):

```bash
npm run dev
```

Приложение будет доступно на:
- `http://localhost:5173`

## Сборка

```bash
npm run build
```