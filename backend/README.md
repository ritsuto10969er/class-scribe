# Class Scribe - Backend

Python 3.11 + FastAPI を使用したバックエンド API サーバ。

## 技術スタック

- **FastAPI** 0.109.0
- **Uvicorn** 0.27.0
- **Python** 3.11.x
- **Pydantic** 2.6.0

## セットアップ

### 1. 仮想環境の作成

```bash
python -m venv venv
```

### 2. 仮想環境のアクティベート

**Linux/macOS:**
```bash
source venv/bin/activate
```

**Windows:**
```bash
venv\Scripts\activate
```

### 3. 依存関係のインストール

```bash
pip install -r requirements.txt
```

### 4. 環境変数の設定

`.env` ファイルが自動的に作成されています。必要に応じて編集してください。

```
HOST=0.0.0.0
PORT=8000
CORS_ORIGINS=http://localhost:3000
APP_NAME=ClassScribe
APP_VERSION=0.1.0
DEBUG=True
```

### 5. 開発サーバの起動

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

サーバが起動したら、以下の URL にアクセスできます：

- API ルート: [http://localhost:8000](http://localhost:8000)
- Swagger UI: [http://localhost:8000/docs](http://localhost:8000/docs)
- ReDoc: [http://localhost:8000/redoc](http://localhost:8000/redoc)

## API エンドポイント

### Phase 0 エンドポイント

- `GET /` - ルートエンドポイント（API 情報）
- `GET /api/health` - ヘルスチェック
- `GET /api/hello` - Hello World メッセージ

詳細は Swagger UI ([http://localhost:8000/docs](http://localhost:8000/docs)) を参照してください。

## プロジェクト構造

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py        # FastAPI エントリポイント
│   ├── config.py      # 設定管理
│   └── routers/       # API ルーター
│       ├── __init__.py
│       └── hello.py   # Hello World エンドポイント
├── tests/             # テストコード（Phase 1+）
├── requirements.txt   # Python 依存関係
└── .env              # 環境変数
```

## CORS 設定

デフォルトで `http://localhost:3000` (Next.js) からのリクエストを許可しています。
他のオリジンを許可する場合は、`.env` ファイルの `CORS_ORIGINS` を編集してください。
