'use client'

import type React from 'react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { contactFormSchema, type ContactFormData, type FormStatus, type ApiResponse } from '@/types'

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>('idle')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  })

  async function onSubmit(data: ContactFormData): Promise<void> {
    setStatus('submitting')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result: ApiResponse = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Request failed')
      }

      setStatus('success')
      reset()
    } catch (error) {
      console.error('Contact form error:', error)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card/70 p-6 backdrop-blur-md">
          <h2 className="text-2xl font-semibold tracking-tight">Get a Quote</h2>
          <p className="mt-2 text-muted-foreground">
            Tell us about your temperature requirements and deployment location.
          </p>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                {...register('name')}
                placeholder="Your full name"
                aria-invalid={errors.name ? 'true' : 'false'}
              />
              {errors.name && <p className="text-sm text-red-600">{errors.name.message}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="company">Company</Label>
              <Input
                id="company"
                {...register('company')}
                placeholder="Company name"
                aria-invalid={errors.company ? 'true' : 'false'}
              />
              {errors.company && <p className="text-sm text-red-600">{errors.company.message}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                {...register('email')}
                placeholder="you@company.com"
                aria-invalid={errors.email ? 'true' : 'false'}
              />
              {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                {...register('message')}
                placeholder="Container size, temperature range, location, duration..."
                aria-invalid={errors.message ? 'true' : 'false'}
              />
              {errors.message && <p className="text-sm text-red-600">{errors.message.message}</p>}
            </div>
            <Button
              type="submit"
              disabled={isSubmitting || status === 'submitting'}
              className="bg-accent text-accent-foreground hover:opacity-90"
              aria-live="polite"
            >
              {status === 'submitting' ? 'Sending...' : 'Submit'}
            </Button>
            {status === 'success' && (
              <p className="text-sm text-green-600">
                Thanks—our team will get back to you shortly.
              </p>
            )}
            {status === 'error' && (
              <p className="text-sm text-red-600">Something went wrong. Please try again.</p>
            )}
          </form>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h3 className="text-lg font-semibold">Contact</h3>
          <div className="mt-4 space-y-2 text-sm">
            <p>
              <span className="text-muted-foreground">Office:</span> Biforst Sdn Bhd, Port Klang,
              Selangor
            </p>
            <p>
              <span className="text-muted-foreground">Phone:</span> +60 3-0000 0000
            </p>
            <p>
              <span className="text-muted-foreground">Email:</span> sales@biforst.my
            </p>
          </div>
          <div className="mt-4 overflow-hidden rounded-lg border border-border">
            <iframe
              title="Biforst Office Map - Port Klang"
              src="https://www.google.com/maps?q=Port%20Klang,%20Selangor&output=embed"
              className="h-64 w-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
