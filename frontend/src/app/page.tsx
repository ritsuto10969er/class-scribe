'use client'

import { useEffect, useState } from 'react'
import { getHelloMessage, checkHealth } from '@/lib/api'

export default function Home() {
  const [message, setMessage] = useState<string>('Loading...')
  const [health, setHealth] = useState<string>('Checking...')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchData() {
      try {
        // ヘルスチェック
        const healthData = await checkHealth()
        setHealth(`Status: ${healthData.status}, Version: ${healthData.version}`)

        // Hello World メッセージ取得
        const helloData = await getHelloMessage()
        setMessage(helloData.message)
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error'
        setError(errorMessage)
        setMessage('Failed to load message')
        setHealth('Failed to check health')
      }
    }

    fetchData()
  }, [])

  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        maxWidth: '600px',
        padding: '40px',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          marginBottom: '24px',
          color: '#333'
        }}>
          Class Scribe
        </h1>

        <h2 style={{
          fontSize: '1.5rem',
          marginBottom: '16px',
          color: '#666'
        }}>
          Phase 0: Hello World
        </h2>

        <div style={{
          marginBottom: '16px',
          padding: '16px',
          backgroundColor: '#f5f5f5',
          borderRadius: '4px'
        }}>
          <h3 style={{ marginBottom: '8px', color: '#555' }}>Backend Health:</h3>
          <p style={{ margin: 0, color: '#333' }}>{health}</p>
        </div>

        <div style={{
          marginBottom: '16px',
          padding: '16px',
          backgroundColor: '#f5f5f5',
          borderRadius: '4px'
        }}>
          <h3 style={{ marginBottom: '8px', color: '#555' }}>Message from FastAPI:</h3>
          <p style={{ margin: 0, color: '#333', fontWeight: 'bold' }}>{message}</p>
        </div>

        {error && (
          <div style={{
            padding: '16px',
            backgroundColor: '#ffebee',
            borderRadius: '4px',
            color: '#c62828'
          }}>
            <h3 style={{ marginBottom: '8px' }}>Error:</h3>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>{error}</p>
            <p style={{ margin: '8px 0 0 0', fontSize: '0.85rem' }}>
              FastAPIサーバが起動していることを確認してください。
            </p>
          </div>
        )}

        <div style={{
          marginTop: '24px',
          padding: '16px',
          backgroundColor: '#e3f2fd',
          borderRadius: '4px',
          fontSize: '0.9rem',
          color: '#1565c0'
        }}>
          <strong>Next.js:</strong> http://localhost:3000 <br />
          <strong>FastAPI:</strong> http://localhost:8000 <br />
          <strong>API Docs:</strong> http://localhost:8000/docs
        </div>
      </div>
    </main>
  )
}
