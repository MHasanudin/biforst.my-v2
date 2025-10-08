import { z } from 'zod'

// Environment variable schema for validation
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  NEXT_PUBLIC_APP_NAME: z.string().default('Biforst Container Rental'),
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
  NEXT_PUBLIC_CONTACT_EMAIL: z.string().email().default('sales@biforst.my'),

  // Optional variables
  DATABASE_URL: z.string().optional(),
  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.string().optional(),
  SMTP_USER: z.string().optional(),
  SMTP_PASSWORD: z.string().optional(),
  SENDGRID_API_KEY: z.string().optional(),
  RESEND_API_KEY: z.string().optional(),
  GOOGLE_MAPS_API_KEY: z.string().optional(),
})

// Validate environment variables
function validateEnv() {
  try {
    return envSchema.parse(process.env)
  } catch (error) {
    console.error('❌ Invalid environment variables:', error)
    throw new Error('Invalid environment configuration')
  }
}

// Export validated environment
export const env = validateEnv()

// Utility functions
export const isDevelopment = env.NODE_ENV === 'development'
export const isProduction = env.NODE_ENV === 'production'
export const isTest = env.NODE_ENV === 'test'

// App configuration
export const appConfig = {
  name: env.NEXT_PUBLIC_APP_NAME,
  url: env.NEXT_PUBLIC_APP_URL,
  contactEmail: env.NEXT_PUBLIC_CONTACT_EMAIL,

  // Feature flags
  features: {
    analytics: isProduction,
    devTools: isDevelopment,
    strictMode: isProduction,
  },

  // API configuration
  api: {
    timeout: 10000, // 10 seconds
    retries: 3,
  },

  // UI configuration
  ui: {
    toastDuration: 5000, // 5 seconds
    animationDuration: 300, // 300ms
  },
} as const

export type AppConfig = typeof appConfig
