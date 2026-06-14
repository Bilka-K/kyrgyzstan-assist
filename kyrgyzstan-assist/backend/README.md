# Tez Jardam — Django Backend

Простой Django-бек с админкой и REST API для управления местами (больницы, аптеки, травмпункты и т.д.).

## Установка

```bash
cd backend
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

## Запуск

```bash
python manage.py migrate
python manage.py createsuperuser    # создать первого админа
python manage.py runserver
```

Открой:

- Админка: http://127.0.0.1:8000/admin/
- API:     http://127.0.0.1:8000/api/places/
- Категории: http://127.0.0.1:8000/api/categories/

## Дать другим админку

Через `manage.py shell`:

```bash
python manage.py shell -c "from django.contrib.auth.models import User; u=User.objects.get(username='friend'); u.is_staff=True; u.is_superuser=True; u.save()"
```

Или прямо в админке (`/admin/auth/user/`) поставить галочки **Staff status** и **Superuser status**.

## Модели

- `Category` — категория (`hospital`, `pharmacy`, `trauma`, `dentistry`, `clinic`, `surgery`) с переводами имени на RU/KY/EN.
- `Place` — конкретное место с координатами, адресом, телефоном, часами работы.

## API (REST)

| Метод | URL                           | Описание                |
|-------|-------------------------------|-------------------------|
| GET   | `/api/places/`                | список                  |
| POST  | `/api/places/`                | создать (нужен логин)   |
| GET   | `/api/places/<id>/`           | один                    |
| PUT/PATCH | `/api/places/<id>/`       | обновить                |
| DELETE | `/api/places/<id>/`          | удалить                 |
| GET   | `/api/categories/`            | категории               |

CORS открыт для всех — фронтенд (Vite на :5173 или Lovable preview) может ходить напрямую.