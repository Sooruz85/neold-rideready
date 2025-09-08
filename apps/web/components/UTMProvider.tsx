'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { parseUTMFromURL, storeUTMInCookie, getUTMFromCookie, type UTMParams } from '@/lib/utm'

interface UTMContextType {
  utm: UTMParams
  source: string
}

const UTMContext = createContext<UTMContextType>({
  utm: {},
  source: 'direct',
})

export const useUTM = () => useContext(UTMContext)

export function UTMProvider({ children }: { children: React.ReactNode }) {
  const [utm, setUtm] = useState<UTMParams>({})
  const [source, setSource] = useState('direct')

  useEffect(() => {
    // Parse UTM from URL on first load
    const urlUTM = parseUTMFromURL()
    if (Object.keys(urlUTM).length > 0) {
      storeUTMInCookie(urlUTM)
      setUtm(urlUTM)
      setSource(urlUTM.utm_source || 'direct')
    } else {
      // Get UTM from cookie if no URL params
      const cookieUTM = getUTMFromCookie()
      setUtm(cookieUTM)
      setSource(cookieUTM.utm_source || 'direct')
    }
  }, [])

  return (
    <UTMContext.Provider value={{ utm, source }}>
      {children}
    </UTMContext.Provider>
  )
}
