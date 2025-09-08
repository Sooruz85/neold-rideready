import { NextRequest, NextResponse } from 'next/server'
import { rdvSchema } from '@/lib/validators'
import { supabaseServer } from '@/lib/supabaseServer'
import { getSheetsService } from '@/lib/sheets'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = rdvSchema.parse(body)

    // Try Supabase first
    if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const { data, error } = await supabaseServer
        .from('rdv')
        .insert([{
          lead_id: validatedData.leadId || null,
          slot: validatedData.slot,
          location: validatedData.location || null,
          notes: validatedData.notes || null,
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
          leadId: validatedData.leadId,
          name: 'book_rdv',
          payload: { slot: validatedData.slot, location: validatedData.location },
        }),
      })

      return NextResponse.json(data)
    }

    // Fallback to Google Sheets
    const sheetsService = getSheetsService()
    if (sheetsService) {
      const rdvData = {
        lead_id: validatedData.leadId || '',
        slot: validatedData.slot,
        location: validatedData.location || '',
        notes: validatedData.notes || '',
        created_at: new Date().toISOString(),
      }

      await sheetsService.appendEvent({
        lead_id: validatedData.leadId || '',
        name: 'book_rdv',
        payload: { slot: validatedData.slot, location: validatedData.location },
        created_at: new Date().toISOString(),
      })

      return NextResponse.json({ id: 'sheets-' + Date.now(), ...rdvData })
    }

    throw new Error('No database configured')

  } catch (error) {
    console.error('Error creating RDV:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
