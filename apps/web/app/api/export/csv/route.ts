import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabaseServer'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    // Check for API key or basic auth
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const apiKey = authHeader.split(' ')[1]
    if (apiKey !== process.env.EXPORT_API_KEY) {
      return NextResponse.json({ error: 'Invalid API key' }, { status: 401 })
    }

    if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json({ error: 'Supabase not configured' }, { status: 500 })
    }

    // Get leads
    const { data: leads, error: leadsError } = await supabaseServer
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false })

    if (leadsError) {
      throw new Error('Failed to fetch leads')
    }

    // Get events
    const { data: events, error: eventsError } = await supabaseServer
      .from('events')
      .select('*')
      .order('created_at', { ascending: false })

    if (eventsError) {
      throw new Error('Failed to fetch events')
    }

    // Get RDV
    const { data: rdv, error: rdvError } = await supabaseServer
      .from('rdv')
      .select('*')
      .order('created_at', { ascending: false })

    if (rdvError) {
      throw new Error('Failed to fetch RDV')
    }

    // Convert to CSV
    const leadsCSV = convertToCSV(leads, [
      'id', 'email', 'postal_code', 'km', 'utm', 'source', 'optin', 'created_at'
    ])

    const eventsCSV = convertToCSV(events, [
      'id', 'lead_id', 'name', 'payload', 'created_at'
    ])

    const rdvCSV = convertToCSV(rdv, [
      'id', 'lead_id', 'slot', 'location', 'notes', 'created_at'
    ])

    const csv = `=== LEADS ===\n${leadsCSV}\n\n=== EVENTS ===\n${eventsCSV}\n\n=== RDV ===\n${rdvCSV}`

    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': 'attachment; filename="rideready-export.csv"',
      },
    })

  } catch (error) {
    console.error('Error exporting CSV:', error)
    return NextResponse.json({ error: 'Export failed' }, { status: 500 })
  }
}

function convertToCSV(data: any[], columns: string[]): string {
  if (!data || data.length === 0) {
    return columns.join(',')
  }

  const headers = columns.join(',')
  const rows = data.map(row => 
    columns.map(col => {
      const value = row[col]
      if (value === null || value === undefined) return ''
      if (typeof value === 'object') return JSON.stringify(value)
      return String(value).replace(/,/g, ';')
    }).join(',')
  )

  return [headers, ...rows].join('\n')
}
