/** @type {import('next').NextConfig} */
const nextConfig = {
  // 厳格モード有効化（開発時の警告強化）
  reactStrictMode: true,

  // 画像最適化
  images: {
    domains: [],
  },

  // 環境変数のバリデーション
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
}

module.exports = nextConfig
