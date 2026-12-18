from dotenv import load_dotenv
from sqlalchemy import create_engine
import os

load_dotenv()

DATABASEURL = os.getenv('TURSO_DATABASE_URL')
DATABASETOKEN = os.getenv('TURSO_AUTH_TOKEN')

engine = create_engine(
    ""
)