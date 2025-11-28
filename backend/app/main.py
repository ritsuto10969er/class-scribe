"""
Class Scribe - FastAPI アプリケーションエントリポイント
Phase 0: 最小構成のHello World実装
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.routers import hello


# FastAPI アプリケーションの初期化
app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description="講義音声書き起こしWebアプリケーション",
    debug=settings.debug,
)

# CORS ミドルウェアの設定
# Next.js (http://localhost:3000) からのリクエストを許可
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,  # Next.js のオリジンを許可
    allow_credentials=True,
    allow_methods=["*"],  # すべての HTTP メソッドを許可
    allow_headers=["*"],  # すべてのヘッダーを許可
)

# ルーターの登録
app.include_router(hello.router)


@app.get("/")
async def root():
    """
    ルートエンドポイント
    API の基本情報を返す
    """
    return {
        "app": settings.app_name,
        "version": settings.app_version,
        "status": "running",
        "docs": "/docs",
        "redoc": "/redoc"
    }
