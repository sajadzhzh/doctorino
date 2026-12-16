from fastapi import FastAPI

app = FastAPI(
    title="Doctorino API",
    description="Backend API for Doctorino medical appointment platform",
    version="1.0.0"
)


@app.get("/")
def root_page():
    return {
        "message": "Doctorino API is running!"
    }
