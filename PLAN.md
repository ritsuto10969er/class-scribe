# Class Scribe - Phase 0 Architecture Plan

## フェーズ 0：環境準備 & 最小構成の確認

---

## 1. プロジェクト概要

### 1.1 プロジェクト名

**Class Scribe** - 講義音声書き起こし Web アプリケーション

### 1.2 Phase 0 の目的

Next.js 14 フロントエンドと FastAPI バックエンドが、ローカル環境で 2 プロセスとして独立稼働し、相互通信可能な「Hello World」環境を確立する。

### 1.3 Phase 0 の成功基準

- [ ] Next.js 開発サーバが起動し、ブラウザでアクセス可能
- [ ] FastAPI サーバが起動し、API エンドポイントにアクセス可能
- [ ] Next.js から FastAPI への HTTP 通信が成功（CORS 対応済み）
- [ ] 両プロセスが並行稼働し、リロード・デバッグが可能
- [ ] 環境変数による設定管理が機能

---

## 2. アーキテクチャ決定事項（Architecture Decision Records）

### 2.1 2 プロセス構成の採用理由

#### 決定内容

フロントエンドとバックエンドを**完全に分離した 2 つの独立プロセス**として開発・稼働させる。

#### 理由

1. **技術スタックの最適化**: Next.js（TypeScript）と FastAPI（Python）は異なるランタイムで動作
2. **開発効率**: フロントエンドとバックエンドを独立して開発・デバッグ可能
3. **スケーラビリティ**: 将来的に各コンポーネントを独立してスケール可能
4. **責任分離**:
   - Next.js: UI/UX、クライアントサイドロジック、SSR
   - FastAPI: 音声処理、文字起こし API、ビジネスロジック

#### トレードオフ

- 2 つのサーバを同時起動する必要がある（開発時）
- CORS 設定が必要
- 環境変数の管理が 2 箇所になる

---

### 2.2 通信方式

#### 決定内容

Next.js → FastAPI への通信は **HTTP REST API** を使用

#### Phase 0 の通信仕様

- **プロトコル**: HTTP/1.1
- **フォーマット**: JSON
- **認証**: Phase 0 では未実装（Phase 1+ で JWT 等を検討）
- **エンドポイント例**:
  - `GET /api/health` - ヘルスチェック
  - `GET /api/hello` - Hello World レスポンス

#### ポート割り当て

- **Next.js**: `http://localhost:3000` (デフォルト)
- **FastAPI**: `http://localhost:8000` (デフォルト)

---

### 2.3 開発環境の前提条件

#### 必須ソフトウェア

- **Node.js**: v18.17.0 以上（推奨: v20.x LTS）
- **npm**: v9.0.0 以上 または **pnpm**: v8.0.0 以上
- **Python**: 3.11.x（3.11.0 ~ 3.11.9）
- **pip**: 23.0 以上

#### 推奨開発環境

- **エディタ**: VS Code with extensions:
  - ESLint
  - Prettier
  - Python
  - Pylance
- **ターミナル**: 複数タブ/ペイン対応（2 プロセス同時起動のため）

---

## 3. ディレクトリ構造

### 3.1 プロジェクトルート構造

```
class-scribe/
├── frontend/              # Next.js プロジェクト
│   ├── .next/            # (生成される) Next.js ビルド成果物
│   ├── public/           # 静的ファイル
│   ├── src/
│   │   ├── app/          # App Router ディレクトリ
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx  # トップページ (Hello World)
│   │   │   └── api/      # (Phase 1+) API Routes (オプション)
│   │   ├── components/   # React コンポーネント
│   │   ├── lib/          # ユーティリティ・ヘルパー
│   │   │   └── api.ts    # FastAPI 通信ロジック
│   │   └── types/        # TypeScript 型定義
│   ├── .env.local        # 環境変数（Git 管理外）
│   ├── .gitignore
│   ├── next.config.js    # Next.js 設定
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
│
├── backend/               # FastAPI プロジェクト
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py       # FastAPI アプリケーションエントリポイント
│   │   ├── routers/      # API ルーター
│   │   │   ├── __init__.py
│   │   │   └── hello.py  # Hello World エンドポイント
│   │   ├── models/       # (Phase 1+) データモデル
│   │   ├── services/     # (Phase 1+) ビジネスロジック
│   │   └── config.py     # 設定管理
│   ├── tests/            # (Phase 1+) テストコード
│   ├── .env              # 環境変数（Git 管理外）
│   ├── .gitignore
│   ├── requirements.txt  # Python 依存関係
│   └── README.md
│
├── .gitignore            # ルート .gitignore
├── PLAN.md               # 本ドキュメント
└── README.md             # プロジェクト全体の説明
```

### 3.2 構造設計の意図

#### フロントエンド (frontend/)

- **App Router 採用**: Next.js 14 の推奨構成
- **src/ ディレクトリ**: プロジェクトファイルを整理するための標準的な配置
- **lib/api.ts**: FastAPI との通信ロジックを集約（再利用性向上）

#### バックエンド (backend/)

- **app/ ディレクトリ**: FastAPI アプリケーションコードを配置
- **routers/ 分割**: エンドポイントを機能別に分離（スケーラビリティ）
- **config.py**: 環境変数・設定を一元管理

---

## 4. 技術スタック詳細

### 4.1 フロントエンド

#### コア技術

- **フレームワーク**: Next.js 14.x
  - App Router を使用
  - Server Components をデフォルト採用
  - Client Components は必要に応じて使用（'use client' ディレクティブ）
- **言語**: TypeScript 5.x
- **スタイリング**: (Phase 0 では最小限)
  - Next.js 標準の CSS Modules または
  - Tailwind CSS（推奨）

#### Phase 0 必須依存関係

```json
{
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "typescript": "^5.0.0",
    "eslint": "^8.0.0",
    "eslint-config-next": "^14.2.0"
  }
}
```

#### 推奨追加依存関係（実装時判断）

- `axios` または `fetch` (ブラウザ標準) - API 通信
- `tailwindcss` - スタイリング（オプション）

---

### 4.2 バックエンド

#### コア技術

- **フレームワーク**: FastAPI 0.109.x 以上
- **言語**: Python 3.11.x
- **ASGI サーバ**: Uvicorn 0.27.x 以上
- **CORS**: fastapi.middleware.cors.CORSMiddleware

#### Phase 0 必須依存関係 (requirements.txt)

```
fastapi==0.109.0
uvicorn[standard]==0.27.0
python-dotenv==1.0.0
pydantic==2.6.0
pydantic-settings==2.1.0
```

#### 依存関係の説明

- **fastapi**: Web フレームワーク本体
- **uvicorn**: ASGI サーバ（開発・本番両用）
- **python-dotenv**: .env ファイルから環境変数を読み込み
- **pydantic**: データバリデーション・設定管理
- **pydantic-settings**: 環境変数からの設定読み込み

---

## 5. 環境変数設計

### 5.1 フロントエンド (.env.local)

```
# FastAPI バックエンドの URL
NEXT_PUBLIC_API_URL=http://localhost:8000

# Next.js 設定
NODE_ENV=development
```

#### 命名規則

- `NEXT_PUBLIC_*`: クライアントサイドで使用可能（ブラウザに公開される）
- その他: サーバサイド専用

---

### 5.2 バックエンド (.env)

```
# サーバ設定
HOST=0.0.0.0
PORT=8000

# CORS 設定
CORS_ORIGINS=http://localhost:3000

# アプリケーション設定
APP_NAME=ClassScribe
APP_VERSION=0.1.0
DEBUG=True
```

#### 設計意図

- **HOST=0.0.0.0**: すべてのネットワークインターフェースでリッスン（Docker 対応も視野）
- **CORS_ORIGINS**: セキュリティのため、許可するオリジンを明示的に指定
- **DEBUG**: 開発時はエラー詳細を表示

---

## 6. 開発ワークフロー

### 6.1 初期セットアップ手順

#### 6.1.1 プロジェクトクローン・ディレクトリ作成

```bash
# 既存の class-scribe ディレクトリが存在すると仮定
cd class-scribe
# frontend と backend ディレクトリは既に作成済み
```

#### 6.1.2 フロントエンドセットアップ

```bash
cd frontend
npx create-next-app@latest . --typescript --app --no-src --tailwind --eslint
# または手動で package.json 作成後
npm install

# .env.local ファイル作成
echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local
```

#### 6.1.3 バックエンドセットアップ

```bash
cd ../backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# requirements.txt 作成後
pip install -r requirements.txt

# .env ファイル作成
echo "HOST=0.0.0.0" > .env
echo "PORT=8000" >> .env
echo "CORS_ORIGINS=http://localhost:3000" >> .env
```

---

### 6.2 開発サーバ起動

#### ターミナル 1: FastAPI サーバ起動

```bash
cd backend
source venv/bin/activate  # 仮想環境アクティベート
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**起動確認**:

- ブラウザで `http://localhost:8000/docs` にアクセス
- FastAPI 自動生成 API ドキュメント（Swagger UI）が表示される

#### ターミナル 2: Next.js サーバ起動

```bash
cd frontend
npm run dev
```

**起動確認**:

- ブラウザで `http://localhost:3000` にアクセス
- Next.js のトップページが表示される

---

### 6.3 通信フロー設計

#### Phase 0 の動作シーケンス

```
1. ユーザがブラウザで http://localhost:3000 にアクセス
   ↓
2. Next.js が page.tsx をレンダリング
   ↓
3. クライアントサイドで FastAPI に HTTP リクエスト送信
   GET http://localhost:8000/api/hello
   ↓
4. FastAPI が JSON レスポンスを返却
   { "message": "Hello from FastAPI!" }
   ↓
5. Next.js がレスポンスを画面に表示
   "Hello World: Hello from FastAPI!"
```

#### API エンドポイント仕様（Phase 0）

**1. ヘルスチェック**

- **エンドポイント**: `GET /api/health`
- **レスポンス**:
  ```json
  {
    "status": "ok",
    "version": "0.1.0"
  }
  ```

**2. Hello World**

- **エンドポイント**: `GET /api/hello`
- **レスポンス**:
  ```json
  {
    "message": "Hello from FastAPI!",
    "timestamp": "2025-01-15T10:30:00Z"
  }
  ```

---

### 6.4 CORS 設定の詳細

#### 問題点

ブラウザのセキュリティポリシーにより、`http://localhost:3000` (Next.js) から `http://localhost:8000` (FastAPI) への通信は、デフォルトでは **CORS エラー** となる。

#### 解決策

FastAPI 側で CORSMiddleware を設定し、Next.js のオリジンを許可する。

#### 設定内容 (app/main.py)

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Next.js のオリジン
    allow_credentials=True,
    allow_methods=["*"],  # すべての HTTP メソッドを許可
    allow_headers=["*"],  # すべてのヘッダーを許可
)
```

#### セキュリティ考慮事項

- Phase 0 では開発環境のため `allow_methods=["*"]` で問題なし
- Phase 1+ 本番環境では、必要最小限のメソッド・ヘッダーのみ許可すること

---

## 7. 設定ファイル詳細

### 7.1 Next.js 設定 (next.config.js)

#### Phase 0 の推奨設定

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  // 厳格モード有効化（開発時の警告強化）
  reactStrictMode: true,

  // 画像最適化（Phase 0 では使用しないが、設定推奨）
  images: {
    domains: [],
  },

  // 環境変数のバリデーション（オプション）
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
};

module.exports = nextConfig;
```

---

### 7.2 TypeScript 設定 (tsconfig.json)

#### 推奨設定（Next.js デフォルトをベースに調整）

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

---

### 7.3 Python 設定 (backend/app/config.py)

#### 設計意図

pydantic-settings を使用して、環境変数から設定を型安全に読み込む。

#### 実装方針

```python
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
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

settings = Settings()
```

---

## 8. Git 管理方針

### 8.1 .gitignore 設計

#### ルート .gitignore

```
# 環境変数（機密情報）
.env
.env.local
.env.*.local

# 各サブプロジェクトの成果物
frontend/.next/
frontend/out/
frontend/node_modules/

backend/__pycache__/
backend/*.pyc
backend/venv/
backend/.pytest_cache/

# エディタ設定
.vscode/
.idea/
*.swp
*.swo

# OS 固有ファイル
.DS_Store
Thumbs.db
```

### 8.2 初回コミット戦略

#### コミット順序

1. `PLAN.md` と `README.md` をコミット（設計ドキュメント）
2. フロントエンド初期セットアップをコミット
3. バックエンド初期セットアップをコミット
4. Hello World 実装をコミット

### 8.3 ブランチ戦略・コミットルール

本プロジェクトの具体的な Git ブランチ戦略および
コミットメッセージ規約は、次のドキュメントに定義する：

- `docs/dev-rules/git-branching.md`
  開発時や AI ツール（Claude, ChatGPT, Gemini, Copilot など）を利用する際は、
  このファイルのルールに従うこと。

---

## 9. エラーハンドリング方針（Phase 0）

### 9.1 フロントエンド

#### API 通信エラー処理

- **ネットワークエラー**: ユーザにエラーメッセージを表示
- **タイムアウト**: 10 秒でタイムアウト設定
- **HTTP エラー（4xx, 5xx）**: エラーメッセージを表示

#### 実装方針

```typescript
// lib/api.ts での例外処理イメージ
try {
  const response = await fetch(`${API_URL}/api/hello`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return await response.json();
} catch (error) {
  console.error('API request failed:', error);
  throw error; // 呼び出し元で処理
}
```

---

### 9.2 バックエンド

#### エラーレスポンス形式

```json
{
  "detail": "エラーメッセージ",
  "status_code": 400
}
```

#### FastAPI のデフォルト例外ハンドラを使用

Phase 0 ではカスタム例外ハンドラは不要。FastAPI の標準動作に依存。

---

## 10. 次のステップ（Phase 1 への準備）

### 10.1 Phase 0 完了チェックリスト

実装担当者は、以下がすべて動作することを確認してください：

- [ ] `npm run dev` で Next.js が起動（エラーなし）
- [ ] `uvicorn app.main:app --reload` で FastAPI が起動（エラーなし）
- [ ] `http://localhost:3000` でトップページが表示
- [ ] `http://localhost:8000/docs` で API ドキュメントが表示
- [ ] Next.js から FastAPI への通信が成功（コンソールエラーなし）
- [ ] ブラウザに「Hello from FastAPI!」が表示される

---

### 10.2 Phase 1 で追加予定の機能（参考情報）

以下は Phase 0 の範囲外だが、アーキテクチャ設計時に考慮した将来機能：

- **音声ファイルアップロード**: multipart/form-data 対応
- **音声書き起こし**: Whisper API 統合
- **データベース**: SQLite または PostgreSQL
- **認証**: JWT トークン
- **テスト**: Jest (frontend), pytest (backend)
- **デプロイ**: Docker コンテナ化

---

## 11. 実装担当者への引き継ぎ事項

### 11.1 実装の優先順位

1. **バックエンド** FastAPI の Hello World エンドポイント実装

   - `app/main.py` に FastAPI インスタンス作成
   - CORS ミドルウェア設定
   - `app/routers/hello.py` に GET エンドポイント作成

2. **フロントエンド** Next.js の Hello World ページ実装

   - `src/app/page.tsx` にトップページ作成
   - `src/lib/api.ts` に FastAPI 通信関数作成
   - 取得したメッセージを画面に表示

3. **動作確認**
   - 両サーバを起動し、通信が成功することを確認
   - ブラウザコンソールにエラーがないことを確認

---

### 11.2 技術的注意点

#### Next.js 14 App Router の特性

- **デフォルトは Server Components**: サーバサイドでレンダリング
- **Client Components**: インタラクティブな UI や React Hooks を使う場合は `'use client'` ディレクティブが必要
- **API 通信**: Server Components では直接 fetch 可能、Client Components では useEffect 等で実行

#### FastAPI の自動ドキュメント

- `/docs`: Swagger UI（対話的 API テスト）
- `/redoc`: ReDoc（読みやすい API ドキュメント）
- Phase 0 で特別な設定は不要（FastAPI が自動生成）

#### CORS トラブルシューティング

もし CORS エラーが発生した場合：

1. FastAPI のコンソールに CORS 関連のログが出ているか確認
2. ブラウザの開発者ツール（Network タブ）で OPTIONS リクエストが成功しているか確認
3. `allow_origins` に Next.js の URL が正しく設定されているか確認

---

### 11.3 推奨実装順序の詳細

#### ステップ 1: バックエンド骨格作成

1. `backend/app/main.py` 作成
   - FastAPI インスタンス初期化
   - CORS ミドルウェア追加
2. `backend/app/config.py` 作成
   - 環境変数読み込み
3. `backend/app/routers/hello.py` 作成
   - `/api/hello` エンドポイント実装
4. `backend/requirements.txt` 作成・依存関係インストール
5. Uvicorn で起動確認

#### ステップ 2: フロントエンド骨格作成

1. `frontend/` に Next.js プロジェクト初期化
2. `frontend/src/app/page.tsx` 編集
   - 基本的な UI 構造作成
3. `frontend/src/lib/api.ts` 作成
   - FastAPI 通信関数実装
4. `frontend/.env.local` 作成
   - API URL 設定
5. `npm run dev` で起動確認

#### ステップ 3: 統合テスト

1. 両サーバを同時起動
2. ブラウザで `http://localhost:3000` にアクセス
3. FastAPI からのレスポンスが画面に表示されることを確認
4. ブラウザコンソールにエラーがないことを確認

---

## 12. まとめ

### 12.1 Phase 0 の設計思想

本設計書は、**最小限の機能で動作する環境を迅速に構築する**ことを最優先としています。以下の原則に従っています：

1. **シンプルさ**: 不要な抽象化や過剰な設計を避ける
2. **実証可能性**: すべての決定事項が動作確認可能
3. **拡張性**: Phase 1+ で機能追加しやすい構造
4. **明確性**: 実装担当者が迷わない具体的な指示

---

### 12.2 成果物の確認

Phase 0 完了時、以下のファイルが存在し、動作していること：

#### フロントエンド

- `frontend/package.json` - 依存関係定義
- `frontend/next.config.js` - Next.js 設定
- `frontend/tsconfig.json` - TypeScript 設定
- `frontend/.env.local` - 環境変数
- `frontend/src/app/page.tsx` - トップページ
- `frontend/src/lib/api.ts` - API 通信ロジック

#### バックエンド

- `backend/requirements.txt` - Python 依存関係
- `backend/.env` - 環境変数
- `backend/app/main.py` - FastAPI エントリポイント
- `backend/app/config.py` - 設定管理
- `backend/app/routers/hello.py` - Hello World エンドポイント

#### ドキュメント

- `PLAN.md` - 本ドキュメント
- `README.md` - プロジェクト概要

---

### 12.3 実装担当者へのメッセージ

本設計書に従って実装すれば、**1-2 時間で Phase 0 が完了**するはずです。

各セクションは独立して参照可能ですが、特に以下を重点的に確認してください：

- **セクション 3**: ディレクトリ構造
- **セクション 4**: 技術スタック（依存関係のバージョン）
- **セクション 5**: 環境変数
- **セクション 6**: 開発ワークフロー
- **セクション 11**: 実装の優先順位

不明点があれば、本ドキュメントの該当セクションを再確認するか、設計者に問い合わせてください。

**Good luck with the implementation!**

---

## 変更履歴

| バージョン | 日付       | 変更内容         | 作成者    |
| ---------- | ---------- | ---------------- | --------- |
| 0.1.0      | 2025-01-28 | Phase 0 初版作成 | Architect |

---

**End of Document**
