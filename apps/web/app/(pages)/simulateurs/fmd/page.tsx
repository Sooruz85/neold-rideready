'use client'

import { useState, useEffect } from 'react'
import { FMDCalculator } from '@/components/FMDCalculator'
import { event } from '@/lib/ga'
import Link from 'next/link'

export default function FMDSimulatorPage() {
  useEffect(() => {
    event({
      action: 'view_fmd',
      category: 'engagement',
    })
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Simulateur Forfait Mobilités Durables (FMD)
          </h1>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Calculez les économies pour votre entreprise avec le Forfait Mobilités Durables. 
            Comparez les coûts entre vélo neuf et reconditionné avec prise en charge FMD.
          </p>
        </div>

        <FMDCalculator />

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/simulateurs/tco" className="btn-primary">
            Simulateur TCO
          </Link>
          <Link href="/rdv" className="btn-secondary">
            Prendre RDV
          </Link>
          <Link href="/" className="btn-secondary">
              Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </div>
  )
}
