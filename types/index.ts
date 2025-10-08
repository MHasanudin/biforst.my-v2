import { z } from 'zod'

// Contact Form Types & Validation
export const contactFormSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name too long'),
  company: z.string().min(1, 'Company is required').max(100, 'Company name too long'),
  email: z.string().email('Invalid email address'),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(1000, 'Message too long'),
})

export type ContactFormData = z.infer<typeof contactFormSchema>

// API Response Types
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Component Props Types
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon' | 'icon-sm' | 'icon-lg'
  asChild?: boolean
}

// Form Status Types
export type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

// Container Specifications (Business Domain Types)
export interface ContainerSpec {
  id: string
  size: '20ft' | '40ft'
  type: 'reefer' | 'dry' | 'open-top'
  temperatureRange: {
    min: number
    max: number
  }
  powerRequirement: string
  capacity: {
    volume: number
    weight: number
  }
}

// Gallery Item Type
export interface GalleryItem {
  id: string
  title: string
  description: string
  imageUrl: string
  category: 'container' | 'facility' | 'transport'
}

// Error Types
export class AppError extends Error {
  code: string
  statusCode?: number
  context?: Record<string, unknown>

  constructor(message: string, code: string = 'UNKNOWN_ERROR') {
    super(message)
    this.name = 'AppError'
    this.code = code
  }
}
