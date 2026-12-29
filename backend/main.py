from fastapi import APIRouter,FastAPI, UploadFile, File, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from backend.app.routers import predict, review, auth, createUser
from backend.app.database.connection import initialize_database
from backend.app.services.model_service import load_model
from backend.app.authentication.dependencies import (get_current_user, require_admin)

# Initizallizing Model for the lifespan of the app
@asynccontextmanager
async def lifespan(app: FastAPI):
    model, class_names = load_model()
    app.state.model = model
    app.state.class_names = class_names

    print("Model init")

    yield

app = FastAPI(lifespan = lifespan)

# routers
app.include_router(predict.router, prefix="/predict", tags=["predict"],dependencies=[Depends(get_current_user)])
app.include_router(review.router, prefix="/runs", tags=["runs"], dependencies=[Depends(get_current_user)])
app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(createUser.router, prefix="/createUser", tags=["createUser"], dependencies=[Depends(require_admin)])

initialize_database()

## Allows react localhost:5173 to send requests to FastAPI localhost 8000
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

## Check connection
@app.get("/")
def home():
    return {"message": "HemaVision backend is running!"}
## visit localhost:8000 t0 see message to backend

