
from fastapi import FastAPI

app = FastAPI(
    title="Chargeur - API de supervision",
    description="Backend de supervision du chargeur par induction",
    version="1.0.0"
)

@app.get("/")
def accueil():
    return {
        "message": "Backend de supervision opérationnel",
        "status": "OK"
    }

@app.get("/api/health")
def health():
    return {
        "status": "healthy"
    }
