# Elibrary Demo

This project has:
- `backend`: Laravel API/application
- `frontend`: Vite + React app

## Prerequisites

- PHP 8.1+
- Composer
- Node.js 18+ and npm
- MySQL (or update DB settings in `backend/.env`)

## 1) Run Backend (Laravel)

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Update database settings in `backend/.env`, then run:

```bash
php artisan migrate
php artisan serve
```

Backend default URL:
- `http://127.0.0.1:8000`

Optional (if you need Laravel Vite assets):

```bash
npm install
npm run dev
```

## 2) Run Frontend (Vite + React)

```bash
cd frontend
npm install
```

Set Gemini key in `frontend/.env.local`:

```env
GEMINI_API_KEY=your_api_key_here
```

Run frontend:

```bash
npm run dev
```

Frontend default URL:
- `http://localhost:5173`

## Quick Start (two terminals)

Terminal 1:

```bash
cd backend
php artisan serve
```

Terminal 2:

```bash
cd frontend
npm run dev
```

