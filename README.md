# Class Scribe

講義音声書き起こしWebアプリケーション

## Phase 0: 環境準備 & 最小構成

このリポジトリは、Next.js 14 (TypeScript) フロントエンドと FastAPI バックエンドが連携する「Hello World」環境を提供します。

## プロジェクト構造

```
class-scribe/
├── frontend/          # Next.js 14 (TypeScript, App Router)
├── backend/           # Python 3.11 + FastAPI
├── PLAN.md           # Phase 0 アーキテクチャ設計書
└── README.md         # 本ファイル
```

## 前提条件

以下のソフトウェアがインストールされている必要があります：

- **Node.js** v18.17.0 以上（推奨: v20.x LTS）
- **npm** v9.0.0 以上
- **Python** 3.11.x
- **pip** 23.0 以上

## クイックスタート

### 1. フロントエンドのセットアップ

```bash
cd frontend
npm install
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) にアクセス。

### 2. バックエンドのセットアップ

**別のターミナルを開いて実行:**

```bash
cd backend
python -m venv venv

# 仮想環境をアクティベート
# Linux/macOS: source venv/bin/activate
# Windows: venv\Scripts\activate

pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

API ドキュメント: [http://localhost:8000/docs](http://localhost:8000/docs)

### 3. 動作確認

1. Next.js が http://localhost:3000 で起動していることを確認
2. FastAPI が http://localhost:8000 で起動していることを確認
3. ブラウザで http://localhost:3000 にアクセス
4. "Hello from FastAPI!" のメッセージが表示されれば成功

## アーキテクチャ

### 技術スタック

#### フロントエンド
- Next.js 14.2.0 (App Router)
- React 18.3.0
- TypeScript 5.0.0

#### バックエンド
- FastAPI 0.109.0
- Uvicorn 0.27.0
- Python 3.11.x
- Pydantic 2.6.0

### 通信方式

- **Next.js → FastAPI**: HTTP REST API (JSON)
- **Next.js**: http://localhost:3000
- **FastAPI**: http://localhost:8000

### API エンドポイント (Phase 0)

- `GET /api/health` - ヘルスチェック
- `GET /api/hello` - Hello World メッセージ

## 開発ワークフロー

### 両サーバを同時起動

ターミナルを2つ開いて、それぞれで以下を実行：

**ターミナル 1 (Backend):**
```bash
cd backend
source venv/bin/activate  # または Windows: venv\Scripts\activate
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**ターミナル 2 (Frontend):**
```bash
cd frontend
npm run dev
```

### トラブルシューティング

#### CORS エラーが発生する場合

1. FastAPI サーバが正常に起動しているか確認
2. `backend/.env` の `CORS_ORIGINS` が `http://localhost:3000` になっているか確認
3. ブラウザの開発者ツール（Network タブ）で OPTIONS リクエストが成功しているか確認

#### FastAPI が起動しない場合

1. Python 3.11.x がインストールされているか確認: `python --version`
2. 仮想環境がアクティベートされているか確認
3. 依存関係がインストールされているか確認: `pip list`

#### Next.js が起動しない場合

1. Node.js がインストールされているか確認: `node --version`
2. 依存関係がインストールされているか確認: `npm list`
3. `.env.local` ファイルが存在するか確認

## Phase 0 完了チェックリスト

- [ ] `npm run dev` で Next.js が起動（エラーなし）
- [ ] `uvicorn app.main:app --reload` で FastAPI が起動（エラーなし）
- [ ] http://localhost:3000 でトップページが表示
- [ ] http://localhost:8000/docs で API ドキュメントが表示
- [ ] Next.js から FastAPI への通信が成功（コンソールエラーなし）
- [ ] ブラウザに「Hello from FastAPI!」が表示される

## 次のステップ (Phase 1)

Phase 0 が完了したら、以下の機能を追加予定：

- 音声ファイルアップロード機能
- 音声書き起こし（Whisper API 統合）
- データベース統合
- 認証機能
- テスト実装

詳細は [PLAN.md](./PLAN.md) を参照してください。

## ドキュメント

- [PLAN.md](./PLAN.md) - Phase 0 アーキテクチャ設計書
- [frontend/README.md](./frontend/README.md) - フロントエンド詳細
- [backend/README.md](./backend/README.md) - バックエンド詳細

## ライセンス

TBD

## 貢献

TBD
