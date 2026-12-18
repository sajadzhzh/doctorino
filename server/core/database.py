from dotenv import load_dotenv
from sqlalchemy import create_engine
import os
from models.models import Base, User

load_dotenv()

DATABASEURL = os.getenv('TURSO_DATABASE_URL')
DATABASETOKEN = os.getenv('TURSO_AUTH_TOKEN')

if not hasattr(os, "register_at_fork"):
    os.register_at_fork = lambda **kwargs: None

engine = create_engine(
    f"sqlite+libsql://{DATABASEURL.removeprefix('libsql://')}?secure=true",
    connect_args={
        "auth_token": DATABASETOKEN,
    },
)
Base.metadata.create_all(engine)