import { supabaseServer } from '../lib/supabaseServer'

async function seed() {
  console.log('🌱 Seeding database...')

  try {
    // Check if Supabase is configured
    if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      console.log('❌ Supabase not configured, skipping seed')
      return
    }

    // Sample leads
    const sampleLeads = [
      {
        email: 'test@example.com',
        postal_code: '33000',
        km: 15,
        utm: { utm_source: 'google', utm_campaign: 'test' },
        source: 'google',
        optin: true,
      },
      {
        email: 'demo@neold.fr',
        postal_code: '75001',
        km: 8,
        utm: { utm_source: 'facebook', utm_campaign: 'demo' },
        source: 'facebook',
        optin: false,
      },
    ]

    // Insert sample leads
    const { data: leads, error: leadsError } = await supabaseServer
      .from('leads')
      .insert(sampleLeads)
      .select()

    if (leadsError) {
      throw new Error(`Failed to insert leads: ${leadsError.message}`)
    }

    console.log(`✅ Inserted ${leads.length} sample leads`)

    // Sample events
    const sampleEvents = [
      {
        lead_id: leads[0].id,
        name: 'view_quiz',
        payload: { page: 'quiz' },
      },
      {
        lead_id: leads[0].id,
        name: 'submit_quiz',
        payload: { source: 'google' },
      },
      {
        lead_id: leads[0].id,
        name: 'view_tco',
        payload: { calculator: 'tco' },
      },
      {
        lead_id: leads[1].id,
        name: 'view_landing',
        payload: { page: 'home' },
      },
    ]

    const { data: events, error: eventsError } = await supabaseServer
      .from('events')
      .insert(sampleEvents)
      .select()

    if (eventsError) {
      throw new Error(`Failed to insert events: ${eventsError.message}`)
    }

    console.log(`✅ Inserted ${events.length} sample events`)

    // Sample RDV
    const sampleRdv = [
      {
        lead_id: leads[0].id,
        slot: 'lundi-matin',
        location: 'bordeaux-centre',
        notes: 'Intéressé par un vélo de ville',
      },
    ]

    const { data: rdv, error: rdvError } = await supabaseServer
      .from('rdv')
      .insert(sampleRdv)
      .select()

    if (rdvError) {
      throw new Error(`Failed to insert RDV: ${rdvError.message}`)
    }

    console.log(`✅ Inserted ${rdv.length} sample RDV`)

    console.log('🎉 Database seeded successfully!')

  } catch (error) {
    console.error('❌ Error seeding database:', error)
    process.exit(1)
  }
}

seed()
