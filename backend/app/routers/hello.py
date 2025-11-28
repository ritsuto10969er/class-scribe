"""
Hello World エンドポイント
Phase 0: 動作確認用の基本的なエンドポイント
"""
from datetime import datetime
from fastapi import APIRouter
from pydantic import BaseModel


router = APIRouter(prefix="/api", tags=["hello"])


class HelloResponse(BaseModel):
    """Hello エンドポイントのレスポンスモデル"""
    message: str
    timestamp: str


class HealthResponse(BaseModel):
    """Health エンドポイントのレスポンスモデル"""
    status: str
    version: str


@router.get("/health", response_model=HealthResponse)
async def health_check():
    """
    ヘルスチェックエンドポイント
    サーバの稼働状態を確認する
    """
    return HealthResponse(
        status="ok",
        version="0.1.0"
    )


@router.get("/hello", response_model=HelloResponse)
async def hello_world():
    """
    Hello World エンドポイント
    Next.js からの通信確認用
    """
    return HelloResponse(
        message="Hello from FastAPI!",
        timestamp=datetime.now().isoformat()
    )
