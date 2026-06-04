import os
import time
from fastapi import FastAPI, Depends
from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.orm import declarative_base, sessionmaker, Session
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# Описываем, какой JSON-объект мы ждем от фронтенда
class SceneCreate(BaseModel):
    title: str
    character: str
    quality: str
    download_url: str

# 1. Настройка подключения к PostgreSQL в Docker
# Вместо 'localhost' мы пишем 'db' (имя сервиса из docker-compose)
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://myuser:mypassword@db:5432/mydb")

# Небольшой костыль для новичков: ждем 3 секунды, чтобы база данных успела запуститься в Docker
time.sleep(3)

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


# 2. Модель базы данных для Кинопаков
class Scene(Base):
    __tablename__ = "scenes"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)  # Название сцены (н-р, "Spider-Man Swing")
    character = Column(String, index=True)  # Персонаж (н-р, "Andrew Garfield")
    quality = Column(String, default="4K")  # Качество (4K, 1080p, HDR)
    download_url = Column(String)  # Ссылка на файл в будущем облаке

# Создаем таблицы в базе данных (если их еще нет)
Base.metadata.create_all(bind=engine)

# 3. Инициализация FastAPI
app = FastAPI(title="Полноценный Бэкенд на FastAPI")

# Настройка CORS, чтобы Next.js мог общаться с FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,  # Возвращаем в True для безопасности локальных сессий
    allow_methods=["*"],
    allow_headers=["*"],
)

# Функция (зависимость) для получения сессии базы данных
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# 4. API Эндпоинты (Маршруты)

@app.get("/")
def home():
    return {"message": "Бэкенд успешно запущен и работает!"}


# 4. API Эндпоинты для работы со сценами

@app.get("/scenes/")
def get_scenes(db: Session = Depends(get_db)):
    return db.query(Scene).all()


# Изменяем POST эндпоинт
@app.post("/scenes/")
# Теперь мы принимаем один объект scene типа SceneCreate из тела (Body) JSON-запроса
def create_scene(scene: SceneCreate, db: Session = Depends(get_db)):
    new_scene = Scene(
        title=scene.title,
        character=scene.character,
        quality=scene.quality,
        download_url=scene.download_url
    )
    db.add(new_scene)
    db.commit()
    db.refresh(new_scene)
    return {"status": "Сцена успешно добавлена", "scene": new_scene}
