"""Creator Innovia — modular local-development FastAPI application."""
from contextlib import asynccontextmanager

from fastapi import Depends, FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pymongo.errors import PyMongoError

from database import client, db, connect, create_indexes
from models import TestData
from auth import ORIGINS, check_origin
import auth
import expenses
import collaborations
import tasks
import team


@asynccontextmanager
async def lifespan(app):
    connect()
    create_indexes()
    yield
    client.close()


app = FastAPI(
    title="Creator Innovia API",
    version="2.0",
    lifespan=lifespan,
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    allow_headers=["Content-Type"],
)


@app.exception_handler(RequestValidationError)
async def validation_error(request: Request, exc: RequestValidationError):
    # Do not return passwords, invite codes or raw submitted values.
    return JSONResponse(status_code=422, content={
        "detail": [{"loc": e["loc"], "msg": e["msg"], "type": e["type"]}
                   for e in exc.errors()]
    })


@app.exception_handler(PyMongoError)
async def database_error(request: Request, exc: PyMongoError):
    # Do not expose database credentials, connection details or raw exceptions.
    return JSONResponse(status_code=503, content={
        "detail": "Database operation failed. Check the backend and Atlas connection."
    })


@app.get("/", tags=["System"])
def home():
    return {"message": "Creator Innovia Backend Running"}


@app.get("/health", tags=["System"])
def health():
    client.admin.command("ping")
    return {"database": "Connected"}


# Retained from the earlier local database test. Remove before deployment.
@app.post("/test", tags=["System"], dependencies=[Depends(check_origin)])
def save_data(data: TestData):
    result = db.test_users.insert_one(data.model_dump())
    return {"message": "Data saved successfully", "id": str(result.inserted_id)}


app.include_router(auth.router)
app.include_router(expenses.router)
app.include_router(collaborations.router)
app.include_router(tasks.router)
app.include_router(team.router)
