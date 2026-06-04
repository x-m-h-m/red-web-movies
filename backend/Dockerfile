# Шаг 1: Берём официальный готовый образ Python
FROM python:3.11-slim

# Шаг 2: Создаем рабочую папку внутри контейнера
WORKDIR /app

# Шаг 3: Копируем список библиотек и устанавливаем их
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Шаг 4: Копируем весь остальной код (наш main.py) в контейнер
COPY . .

# Шаг 5: Команда для запуска сервера внутри контейнера
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]