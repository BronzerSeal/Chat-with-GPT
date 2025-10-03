from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import g4f

app = FastAPI()

# Разрешаем запросы с фронтенда
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # можно указать конкретный домен
    allow_methods=["*"],
    allow_headers=["*"],
)

class Query(BaseModel):
    question: str

@app.post("/ask")
def ask_gpt(query: Query):
    response = g4f.ChatCompletion.create(
        model="gpt-4",
        messages=[{"role": "user", "content": query.question}]
    )
    return {"answer": response}

# TO START:
# uvicorn server:app --reload --port 8000