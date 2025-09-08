import { NextRequest, NextResponse } from 'next/server'
import { eventSchema } from '@/lib/validators'
import { supabaseServer } from '@/lib/supabaseServer'
import { getSheetsService } from '@/lib/sheets'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = eventSchema.parse(body)

    // Try Supabase first
    if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const { data, error } = await supabaseServer
        .from('events')
        .insert([{
          lead_id: validatedData.leadId || null,
          name: validatedData.name,
          payload: validatedData.payload || {},
        }])
        .select()
        .single()

      if (error) {
        console.error('Supabase error:', error)
        throw new Error('Database error')
      }

      return NextResponse.json(data)
    }

    // Fallback to Google Sheets
    const sheetsService = getSheetsService()
    if (sheetsService) {
      const eventData = {
        lead_id: validatedData.leadId || '',
        name: validatedData.name,
        payload: validatedData.payload || {},
        created_at: new Date().toISOString(),
      }

      await sheetsService.appendEvent(eventData)

      return NextResponse.json({ id: 'sheets-' + Date.now(), ...eventData })
    }

    throw new Error('No database configured')

  } catch (error) {
    console.error('Error creating event:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
