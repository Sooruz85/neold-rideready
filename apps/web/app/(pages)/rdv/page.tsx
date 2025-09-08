'use client'

import { useState, useEffect } from 'react'
import { event, trackEvent } from '@/lib/ga'
import Link from 'next/link'
import toast from 'react-hot-toast'

export default function RDVPage() {
  const [formData, setFormData] = useState({
    slot: '',
    location: '',
    notes: '',
  })

  useEffect(() => {
    event({
      action: 'view_rdv',
      category: 'engagement',
    })
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const response = await fetch('/api/rdv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Erreur lors de l\'envoi')
      }

      trackEvent('book_rdv', {
        event_category: 'conversion',
        slot: formData.slot,
      })

      toast.success('Votre demande de RDV a été enregistrée !')
      
      // Redirect to thank you page
      window.location.href = '/merci'
    } catch (error) {
      console.error('Error:', error)
      toast.error('Une erreur est survenue. Veuillez réessayer.')
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Prendre rendez-vous
          </h1>
          <p className="text-gray-600">
            Planifiez un essai gratuit et recevez des conseils personnalisés
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Formulaire RDV */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Informations de contact
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="slot" className="block text-sm font-medium text-gray-700 mb-2">
                  Créneau préféré *
                </label>
                <select
                  name="slot"
                  id="slot"
                  value={formData.slot}
                  onChange={handleInputChange}
                  className="input-field"
                  required
                >
                  <option value="">Sélectionnez un créneau</option>
                  <option value="lundi-matin">Lundi matin (9h-12h)</option>
                  <option value="lundi-apres-midi">Lundi après-midi (14h-18h)</option>
                  <option value="mardi-matin">Mardi matin (9h-12h)</option>
                  <option value="mardi-apres-midi">Mardi après-midi (14h-18h)</option>
                  <option value="mercredi-matin">Mercredi matin (9h-12h)</option>
                  <option value="mercredi-apres-midi">Mercredi après-midi (14h-18h)</option>
                  <option value="jeudi-matin">Jeudi matin (9h-12h)</option>
                  <option value="jeudi-apres-midi">Jeudi après-midi (14h-18h)</option>
                  <option value="vendredi-matin">Vendredi matin (9h-12h)</option>
                  <option value="vendredi-apres-midi">Vendredi après-midi (14h-18h)</option>
                  <option value="samedi-matin">Samedi matin (9h-12h)</option>
                </select>
              </div>

              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                  Lieu préféré
                </label>
                <select
                  name="location"
                  id="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="input-field"
                >
                  <option value="">Sélectionnez un lieu</option>
                  <option value="bordeaux-centre">Bordeaux Centre</option>
                  <option value="bordeaux-lac">Bordeaux Lac</option>
                  <option value="domicile">À domicile</option>
                  <option value="bureau">Au bureau</option>
                </select>
              </div>

              <div>
                <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
                  Informations complémentaires
                </label>
                <textarea
                  name="notes"
                  id="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="Décrivez vos besoins, questions spécifiques..."
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full"
              >
                Confirmer le RDV
              </button>
            </form>
          </div>

          {/* Informations complémentaires */}
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Ce qui vous attend
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Essai gratuit de 30 minutes
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Conseils personnalisés
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Présentation des modèles adaptés
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Calcul TCO personnalisé
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Informations sur la garantie
                </li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Contact
              </h3>
              <div className="space-y-2 text-gray-600">
                <p><strong>Téléphone :</strong> 05 56 XX XX XX</p>
                <p><strong>Email :</strong> contact@neold.fr</p>
                <p><strong>Adresse :</strong> Bordeaux, France</p>
              </div>
            </div>

            <div className="card bg-blue-50">
              <h3 className="text-lg font-semibold text-blue-900 mb-2">
                Alternative Calendly
              </h3>
              <p className="text-blue-800 text-sm mb-4">
                Vous pouvez aussi utiliser notre calendrier en ligne :
              </p>
              <a
                href="https://calendly.com/neold/essai-velo"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm"
              >
                Ouvrir Calendly
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/simulateurs/tco" className="btn-secondary">
            Retour aux simulateurs
          </Link>
          <Link href="/" className="btn-secondary">
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </div>
  )
}
