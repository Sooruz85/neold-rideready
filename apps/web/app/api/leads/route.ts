import { NextRequest, NextResponse } from 'next/server'
import { leadSchema } from '@/lib/validators'
import { supabaseServer } from '@/lib/supabaseServer'
import { getSheetsService } from '@/lib/sheets'
import { RateLimiterMemory } from 'rate-limiter-flexible'

// Rate limiting
const rateLimiter = new RateLimiterMemory({
  keyPrefix: 'leads',
  points: 5, // 5 requests
  duration: 60, // per 60 seconds
})

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = request.ip || request.headers.get('x-forwarded-for') || 'unknown'
    await rateLimiter.consume(ip)

    const body = await request.json()
    
    // Honeypot check
    if (body.website) {
      return NextResponse.json({ error: 'Bot detected' }, { status: 400 })
    }

    // Validate data
    const validatedData = leadSchema.parse(body)

    // Try Supabase first
    if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const { data, error } = await supabaseServer
        .from('leads')
        .insert([{
          email: validatedData.email,
          postal_code: validatedData.postal_code,
          km: validatedData.km,
          utm: validatedData.utm || {},
          source: validatedData.source || 'direct',
          optin: validatedData.optin,
        }])
        .select()
        .single()

      if (error) {
        console.error('Supabase error:', error)
        throw new Error('Database error')
      }

      // Log event
      await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadId: data.id,
          name: 'submit_quiz',
          payload: { source: validatedData.source },
        }),
      })

      return NextResponse.json(data)
    }

    // Fallback to Google Sheets
    const sheetsService = getSheetsService()
    if (sheetsService) {
      const leadData = {
        email: validatedData.email,
        postal_code: validatedData.postal_code,
        km: validatedData.km,
        utm: validatedData.utm || {},
        source: validatedData.source || 'direct',
        optin: validatedData.optin,
        created_at: new Date().toISOString(),
      }

      await sheetsService.appendLead(leadData)

      // Log event
      await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'submit_quiz',
          payload: { source: validatedData.source },
        }),
      })

      return NextResponse.json({ id: 'sheets-' + Date.now(), ...leadData })
    }

    throw new Error('No database configured')

  } catch (error) {
    console.error('Error creating lead:', error)
    
    if (error instanceof Error && error.message.includes('Rate limit exceeded')) {
      return NextResponse.json({ error: 'Trop de requêtes' }, { status: 429 })
    }

    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
