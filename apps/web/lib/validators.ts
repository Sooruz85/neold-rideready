import { z } from 'zod'

export const leadSchema = z.object({
  email: z.string().email('Email invalide'),
  postal_code: z.string().min(5, 'Code postal requis').max(5, 'Code postal invalide'),
  km: z.number().min(0, 'Distance invalide').max(200, 'Distance trop élevée'),
  optin: z.boolean().default(false),
  utm: z.object({
    utm_source: z.string().optional(),
    utm_medium: z.string().optional(),
    utm_campaign: z.string().optional(),
    utm_term: z.string().optional(),
    utm_content: z.string().optional(),
  }).optional(),
  source: z.string().optional(),
})

export const eventSchema = z.object({
  leadId: z.string().uuid().optional(),
  name: z.enum(['view_quiz', 'submit_quiz', 'start_sim', 'book_rdv', 'view_landing', 'view_tco', 'view_fmd']),
  payload: z.record(z.any()).optional(),
})

export const rdvSchema = z.object({
  leadId: z.string().uuid().optional(),
  slot: z.string().min(1, 'Créneau requis'),
  location: z.string().optional(),
  notes: z.string().optional(),
})

export type LeadData = z.infer<typeof leadSchema>
export type EventData = z.infer<typeof eventSchema>
export type RdvData = z.infer<typeof rdvSchema>
