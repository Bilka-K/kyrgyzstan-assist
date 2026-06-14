# Tez Jardam — Скорая помощь Кыргызстана

Учебный проект: вызов 103, карта больниц и аптек, первая помощь, админка, ru/ky/en.

**Стек:** React (JavaScript) + Vite + Django + DRF + SQLite

---

## Бэкенд (Django)

```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_places   # категории и 16 медучреждений
python manage.py createsuperuser
python manage.py runserver
```

API: http://127.0.0.1:8000/api/

| Endpoint | Описание |
|----------|----------|
| `GET /api/places/` | Список мест (без авторизации) |
| `POST /api/register/` | Регистрация `{ "email", "password" }` → token |
| `POST /api/login/` | Вход `{ "email", "password" }` → token |
| `POST /api/places/` | Создать место (нужен token) |
| `/admin/` | Django admin |

---

## Фронтенд (React)

Новый терминал:

```bash
npm install
npm run dev
```

Сайт: http://localhost:5173

---

## Как проверить

1. `npm run dev` — без ошибок
2. `python manage.py runserver` — без ошибок
3. Регистрация на `/admin` → пользователь появляется в `/admin/` Django
4. Карта на главной загружает места с `GET /api/places/`
5. Визуально сайт совпадает с прежней версией (цвета, шрифты, страницы)

---

## Структура

```
kyrgyzstan-assist/
├── backend/          # Django + DRF
│   ├── places/       # модели Place, Category, API
│   └── tezjardam/    # settings, urls
├── src/
│   ├── pages/        # Home, Admin, FirstAid, Contacts, AirQuality
│   ├── components/   # карта, экстренный вызов, layout
│   ├── hooks/        # use-auth, use-places, use-theme
│   ├── api.js        # axios → Django API
│   ├── App.jsx       # react-router-dom
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```
