'use client'

import { useState, useEffect } from 'react'
import { TCOCalculator } from '@/components/TCOCalculator'
import { event } from '@/lib/ga'
import Link from 'next/link'

export default function TCOSimulatorPage() {
  useEffect(() => {
    event({
      action: 'view_tco',
      category: 'engagement',
    })
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Simulateur TCO (Coût Total de Possession)
          </h1>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Comparez le coût total entre un vélo électrique neuf et reconditionné sur 3 ans. 
            Inclut l&apos;achat, la maintenance, l&apos;assurance et la valeur de revente.
          </p>
        </div>

        <TCOCalculator />

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/simulateurs/fmd" className="btn-primary">
            Simulateur FMD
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
