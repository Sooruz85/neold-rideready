'use client'

import { useEffect } from 'react'
import { event, trackEvent } from '@/lib/ga'
import Link from 'next/link'

export default function ThankYouPage() {
  useEffect(() => {
    event({
      action: 'view_merci',
      category: 'conversion',
    })
    
    trackEvent('conversion_complete', {
      event_category: 'conversion',
    })
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-green-100 mb-8">
            <svg className="h-12 w-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Merci pour votre intérêt !
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Votre demande a été enregistrée avec succès. Notre équipe vous contactera dans les plus brefs délais.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="card text-center">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">📧</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Email de confirmation</h3>
              <p className="text-sm text-gray-600">
                Vous recevrez un email de confirmation dans les prochaines minutes
              </p>
            </div>

            <div className="card text-center">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">📞</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Appel de suivi</h3>
              <p className="text-sm text-gray-600">
                Notre équipe vous appellera sous 24h pour planifier votre essai
              </p>
            </div>

            <div className="card text-center">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">🚲</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Essai gratuit</h3>
              <p className="text-sm text-gray-600">
                Testez votre vélo idéal lors d&apos;un essai gratuit de 30 minutes
              </p>
            </div>
          </div>

          <div className="card max-w-2xl mx-auto mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              En attendant, découvrez nos simulateurs
            </h3>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/simulateurs/tco" className="btn-primary flex-1">
                Simulateur TCO
              </Link>
              <Link href="/simulateurs/fmd" className="btn-secondary flex-1">
                Simulateur FMD
              </Link>
            </div>
          </div>

          <div className="card max-w-2xl mx-auto mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Partagez avec vos amis
            </h3>
            <p className="text-gray-600 mb-4">
              Aidez vos proches à découvrir nos vélos électriques reconditionnés
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: 'RideReady by Neold',
                      text: 'Découvre RideReady, des vélos électriques reconditionnés avec garantie !',
                      url: window.location.origin,
                    })
                  } else {
                    navigator.clipboard.writeText(window.location.origin)
                    alert('Lien copié dans le presse-papiers !')
                  }
                }}
                className="btn-primary flex-1"
              >
                Partager
              </button>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.origin)
                  alert('Lien copié dans le presse-papiers !')
                }}
                className="btn-secondary flex-1"
              >
                Copier le lien
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="btn-secondary">
              Retour à l&apos;accueil
            </Link>
            <Link href="/rdv" className="btn-primary">
              Prendre un autre RDV
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
