import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Class Scribe',
  description: '講義音声書き起こしWebアプリケーション',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
