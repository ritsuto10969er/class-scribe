"""
アプリケーション設定管理
環境変数から設定を読み込む
"""
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """アプリケーション設定"""

    # サーバ設定
    host: str = "0.0.0.0"
    port: int = 8000

    # CORS 設定
    cors_origins: list[str] = ["http://localhost:3000"]

    # アプリケーション設定
    app_name: str = "ClassScribe"
    app_version: str = "0.1.0"
    debug: bool = True

    class Config:
        env_file = ".env"
        case_sensitive = False


# 設定のシングルトンインスタンス
settings = Settings()
