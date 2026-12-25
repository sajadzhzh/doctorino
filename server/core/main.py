from fastapi import FastAPI
from core.database import engine
from sqlalchemy import text
from routers.auth import router as auth_router

app = FastAPI(
    title="Doctorino API",
    description="Backend API for Doctorino medical appointment platform",
    version="1.0.0"
)

routers = [
    auth_router,
]

for router in routers:
    app.include_router(router)

@app.get("/test")
def root_page():
    with engine.connect() as session:
        result = session.execute(
        text("PRAGMA table_info(users)")
    ).all()

    return {
    "columns": [
        {
            "id": row[0],
            "name": row[1],
            "type": row[2],
            "notnull": row[3],
            "primary_key": row[5],
        }
        for row in result
    ]
}