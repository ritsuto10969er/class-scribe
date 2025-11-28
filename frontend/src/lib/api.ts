const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export interface HelloResponse {
  message: string
  timestamp: string
}

export interface HealthResponse {
  status: string
  version: string
}

/**
 * FastAPI のヘルスチェックエンドポイントを呼び出す
 */
export async function checkHealth(): Promise<HealthResponse> {
  try {
    const response = await fetch(`${API_URL}/api/health`)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    return await response.json()
  } catch (error) {
    console.error('Health check failed:', error)
    throw error
  }
}

/**
 * FastAPI の Hello World エンドポイントを呼び出す
 */
export async function getHelloMessage(): Promise<HelloResponse> {
  try {
    const response = await fetch(`${API_URL}/api/hello`)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    return await response.json()
  } catch (error) {
    console.error('API request failed:', error)
    throw error
  }
}
