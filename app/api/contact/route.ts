import { NextResponse } from 'next/server'
import { contactFormSchema, type ContactFormData, type ApiResponse } from '@/types'

export async function POST(request: Request): Promise<NextResponse<ApiResponse>> {
  try {
    const body = await request.json()

    // Validate the request body with Zod
    const validationResult = contactFormSchema.safeParse(body)

    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid form data',
          message: validationResult.error.errors.map(e => e.message).join(', '),
        },
        { status: 400 }
      )
    }

    const contactData: ContactFormData = validationResult.data

    // TODO: In production, integrate with:
    // - Email service (SendGrid, Resend, etc.)
    // - CRM system (HubSpot, Salesforce, etc.)
    // - Database storage
    // - Notification system (Slack, Discord, etc.)

    console.log('[Contact Form] Valid submission received:', {
      name: contactData.name,
      company: contactData.company,
      email: contactData.email,
      messageLength: contactData.message.length,
      timestamp: new Date().toISOString(),
    })

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1000))

    return NextResponse.json({
      success: true,
      message: "Thank you! We'll get back to you shortly.",
    })
  } catch (error) {
    console.error('[Contact API] Error:', error)

    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
        message: 'Something went wrong. Please try again later.',
      },
      { status: 500 }
    )
  }
}
