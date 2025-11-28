# Class Scribe - Frontend

Next.js 14 (TypeScript, App Router) を使用したフロントエンドアプリケーション。

## 技術スタック

- **Next.js** 14.2.0
- **React** 18.3.0
- **TypeScript** 5.0.0

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 環境変数の設定

`.env.local` ファイルが自動的に作成されています。必要に応じて編集してください。

```
NEXT_PUBLIC_API_URL=http://localhost:8000
NODE_ENV=development
```

### 3. 開発サーバの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) にアクセスしてください。

## ビルド

```bash
npm run build
npm start
```

## プロジェクト構造

```
frontend/
├── src/
│   ├── app/           # App Router ページ
│   │   ├── layout.tsx # ルートレイアウト
│   │   └── page.tsx   # トップページ
│   ├── lib/           # ユーティリティ
│   │   └── api.ts     # FastAPI 通信ロジック
│   └── types/         # TypeScript 型定義
├── public/            # 静的ファイル
└── package.json
```

## API 通信

`src/lib/api.ts` に FastAPI との通信関数が定義されています。

- `checkHealth()` - ヘルスチェック
- `getHelloMessage()` - Hello World メッセージ取得
