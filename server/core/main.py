from fastapi import FastAPI

router = FastAPI()

@router.get("/")
def root_page():
    return{
        "message" : "Doctorino root API link"
    }