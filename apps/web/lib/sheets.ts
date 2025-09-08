import { google } from 'googleapis'

interface SheetsConfig {
  spreadsheetId: string
  clientEmail: string
  privateKey: string
}

export class GoogleSheetsService {
  private auth: any
  private sheets: any

  constructor(config: SheetsConfig) {
    this.auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: config.clientEmail,
        private_key: config.privateKey.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    })

    this.sheets = google.sheets({ version: 'v4', auth: this.auth })
  }

  async appendLead(data: {
    email: string
    postal_code: string
    km: number
    utm?: any
    source?: string
    optin: boolean
    created_at: string
  }) {
    const values = [
      [
        data.email,
        data.postal_code,
        data.km,
        data.utm ? JSON.stringify(data.utm) : '',
        data.source || 'direct',
        data.optin,
        data.created_at,
      ],
    ]

    await this.sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID!,
      range: 'Leads!A:G',
      valueInputOption: 'RAW',
      requestBody: { values },
    })
  }

  async appendEvent(data: {
    lead_id?: string
    name: string
    payload?: any
    created_at: string
  }) {
    const values = [
      [
        data.lead_id || '',
        data.name,
        data.payload ? JSON.stringify(data.payload) : '',
        data.created_at,
      ],
    ]

    await this.sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID!,
      range: 'Events!A:D',
      valueInputOption: 'RAW',
      requestBody: { values },
    })
  }
}

export const getSheetsService = () => {
  if (!process.env.GOOGLE_SHEETS_ID || !process.env.GOOGLE_CLIENT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY) {
    return null
  }

  return new GoogleSheetsService({
    spreadsheetId: process.env.GOOGLE_SHEETS_ID,
    clientEmail: process.env.GOOGLE_CLIENT_EMAIL,
    privateKey: process.env.GOOGLE_PRIVATE_KEY,
  })
}
