from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="AI Analytics Dashboard API",
    version="1.0.0",
    description="Backend API for AI-powered analytics"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "AI Analytics Dashboard API", "status": "running"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

# Will add routes here later
# from app.routes import auth, analytics, ml, conversation
# app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
# app.include_router(analytics.router, prefix="/api/analytics", tags=["Analytics"])
# app.include_router(ml.router, prefix="/api/ml", tags=["Machine Learning"])
# app.include_router(conversation.router, prefix="/api/conversation", tags=["AI Conversation"])