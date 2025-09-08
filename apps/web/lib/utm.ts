import Cookies from 'js-cookie'

export interface UTMParams {
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_term?: string
  utm_content?: string
}

export const parseUTMFromURL = (): UTMParams => {
  if (typeof window === 'undefined') return {}

  const urlParams = new URLSearchParams(window.location.search)
  const utm: UTMParams = {}

  const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']
  
  utmKeys.forEach(key => {
    const value = urlParams.get(key)
    if (value) {
      utm[key as keyof UTMParams] = value
    }
  })

  return utm
}

export const storeUTMInCookie = (utm: UTMParams) => {
  if (Object.keys(utm).length > 0) {
    Cookies.set('utm_params', JSON.stringify(utm), { 
      expires: 30, // 30 jours
      sameSite: 'lax'
    })
  }
}

export const getUTMFromCookie = (): UTMParams => {
  if (typeof window === 'undefined') return {}

  try {
    const utmCookie = Cookies.get('utm_params')
    return utmCookie ? JSON.parse(utmCookie) : {}
  } catch {
    return {}
  }
}

export const getSource = (): string => {
  if (typeof window === 'undefined') return 'direct'
  
  const utm = getUTMFromCookie()
  return utm.utm_source || 'direct'
}
