import { onCLS, onLCP, onFCP, onTTFB } from 'web-vitals'

type MetricName = 'CLS' | 'LCP' | 'FCP' | 'TTFB'

interface WebVitalsMetric {
  name: MetricName
  value: number
  rating: 'good' | 'needs-improvement' | 'poor'
  delta: number
  id: string
}

// Global gtag function type
declare global {
  function gtag(command: string, targetId: string, config?: Record<string, any>): void
}

function sendToAnalytics(metric: WebVitalsMetric) {
  // In production, send to your analytics service
  // Examples: Google Analytics, Vercel Analytics, DataDog, etc.

  if (process.env.NODE_ENV === 'development') {
    console.log('📊 Web Vitals:', metric)
  }

  // Example implementations:

  // Send to Google Analytics 4
  if (typeof window !== 'undefined' && 'gtag' in window) {
    gtag('event', metric.name, {
      event_category: 'Web Vitals',
      event_label: metric.id,
      value: Math.round(metric.value),
      non_interaction: true,
    })
  }

  // Send to Vercel Analytics (automatically handled by @vercel/analytics)

  // Send to custom analytics endpoint
  if (process.env.NODE_ENV === 'production') {
    fetch('/api/analytics/web-vitals', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(metric),
    }).catch(console.error)
  }
}

export function reportWebVitals() {
  onCLS(sendToAnalytics)
  onLCP(sendToAnalytics)
  onFCP(sendToAnalytics)
  onTTFB(sendToAnalytics)
}

export function initWebVitals() {
  if (typeof window !== 'undefined') {
    reportWebVitals()
  }
}
