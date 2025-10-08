import { AppError } from '@/types'

// Custom error classes
export class ValidationError extends AppError {
  constructor(message: string, field?: string) {
    super(message)
    this.name = 'ValidationError'
    this.code = 'VALIDATION_ERROR'
    this.statusCode = 400
    this.context = { field }
  }
}

export class NetworkError extends AppError {
  constructor(message: string, statusCode?: number) {
    super(message)
    this.name = 'NetworkError'
    this.code = 'NETWORK_ERROR'
    this.statusCode = statusCode || 500
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string) {
    super(`${resource} not found`)
    this.name = 'NotFoundError'
    this.code = 'NOT_FOUND'
    this.statusCode = 404
    this.context = { resource }
  }
}

// Error handler utility
export function handleError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error
  }

  if (error instanceof Error) {
    return new AppError(error.message)
  }

  return new AppError('An unexpected error occurred')
}

// API error handler
export async function handleApiError(response: Response): Promise<never> {
  const contentType = response.headers.get('content-type')
  let errorMessage = `HTTP ${response.status}: ${response.statusText}`

  try {
    if (contentType?.includes('application/json')) {
      const errorData = await response.json()
      errorMessage = errorData.error || errorData.message || errorMessage
    } else {
      errorMessage = (await response.text()) || errorMessage
    }
  } catch {
    // Ignore parsing errors, use default message
  }

  throw new NetworkError(errorMessage, response.status)
}

// Retry utility for API calls
export async function withRetry<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> {
  let lastError: Error

  for (let i = 0; i <= maxRetries; i++) {
    try {
      return await fn()
    } catch (error) {
      lastError = error as Error

      if (i === maxRetries) {
        break
      }

      // Don't retry on certain error types
      if (
        error instanceof ValidationError ||
        (error instanceof NetworkError && error.statusCode && error.statusCode < 500)
      ) {
        break
      }

      // Exponential backoff
      await new Promise(resolve => setTimeout(resolve, delay * Math.pow(2, i)))
    }
  }

  throw lastError!
}

// Safe async function wrapper
export function safeAsync<T extends unknown[], R>(fn: (...args: T) => Promise<R>) {
  return async (...args: T): Promise<[R | null, AppError | null]> => {
    try {
      const result = await fn(...args)
      return [result, null]
    } catch (error) {
      return [null, handleError(error)]
    }
  }
}
