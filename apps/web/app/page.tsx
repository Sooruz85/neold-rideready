'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { pageview, event } from '@/lib/ga'
import { ProofBadges } from '@/components/ProofBadges'
import { UTMProvider } from '@/components/UTMProvider'

export default function LandingPage() {
  useEffect(() => {
    pageview('/')
    event({
      action: 'view_landing',
      category: 'engagement',
    })
  }, [])

  return (
    <UTMProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <div className="flex items-center">
                <h1 className="text-2xl font-bold text-gray-900">RideReady</h1>
                <span className="ml-2 text-sm text-gray-500">by Neold</span>
              </div>
              <nav className="hidden md:flex space-x-8">
                <Link href="/simulateurs/tco" className="text-gray-600 hover:text-gray-900">
                  Simulateur TCO
                </Link>
                <Link href="/simulateurs/fmd" className="text-gray-600 hover:text-gray-900">
                  Simulateur FMD
                </Link>
              </nav>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Votre vélo électrique reconditionné
              <span className="block text-primary-600">à portée de main</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Découvrez nos vélos électriques reconditionnés avec garantie. 
              Quiz personnalisé, simulateurs TCO et RDV gratuits pour trouver le vélo parfait.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/quiz" className="btn-primary text-lg px-8 py-4">
                Commencer le quiz
              </Link>
              <Link href="/simulateurs/tco" className="btn-secondary text-lg px-8 py-4">
                Simuler le TCO
              </Link>
            </div>

            <ProofBadges />
          </div>

          {/* 4 Steps */}
          <div className="mt-20">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              Comment ça marche ?
            </h2>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-600">1</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Quiz personnalisé</h3>
                <p className="text-gray-600">
                  Répondez à quelques questions pour recevoir des recommandations adaptées à vos besoins.
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-600">2</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Preuves de qualité</h3>
                <p className="text-gray-600">
                  Garantie 1 an, reconditionnement à Bordeaux, tests qualité rigoureux.
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-600">3</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Simulateurs</h3>
                <p className="text-gray-600">
                  Calculez le coût total de possession et les économies FMD pour votre entreprise.
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-600">4</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">RDV gratuit</h3>
                <p className="text-gray-600">
                  Planifiez un essai gratuit et recevez des conseils personnalisés de nos experts.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Final */}
          <div className="mt-20 text-center">
            <div className="card max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Prêt à découvrir votre vélo idéal ?
              </h3>
              <p className="text-gray-600 mb-6">
                Commencez par notre quiz personnalisé et recevez des recommandations adaptées à votre profil.
              </p>
              <Link href="/quiz" className="btn-primary text-lg px-8 py-4">
                Commencer maintenant
              </Link>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">RideReady by Neold</h3>
              <p className="text-gray-400 mb-4">
                Vélos électriques reconditionnés avec garantie
              </p>
              <p className="text-sm text-gray-500">
                © 2024 Neold. Tous droits réservés.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </UTMProvider>
  )
}
