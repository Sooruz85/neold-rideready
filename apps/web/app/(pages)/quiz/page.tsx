'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { leadSchema, type LeadData } from '@/lib/validators'
import { event, trackEvent } from '@/lib/ga'
import toast from 'react-hot-toast'
import Link from 'next/link'

export default function QuizPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<LeadData>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      optin: false,
    },
  })

  const optinValue = watch('optin')

  useEffect(() => {
    event({
      action: 'view_quiz',
      category: 'engagement',
    })
  }, [])

  const onSubmit = async (data: LeadData) => {
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error('Erreur lors de l\'envoi')
      }

      const result = await response.json()
      
      // Track event
      trackEvent('submit_quiz', {
        event_category: 'conversion',
        lead_id: result.id,
      })

      toast.success('Merci ! Vos informations ont été enregistrées.')
      
      // Redirect to simulators
      router.push('/simulateurs/tco')
    } catch (error) {
      console.error('Error:', error)
      toast.error('Une erreur est survenue. Veuillez réessayer.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Quiz personnalisé
            </h1>
            <p className="text-gray-600">
              Quelques questions pour vous proposer les meilleures recommandations
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Adresse email *
              </label>
              <input
                {...register('email')}
                type="email"
                id="email"
                className="input-field"
                placeholder="votre@email.com"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            {/* Code postal */}
            <div>
              <label htmlFor="postal_code" className="block text-sm font-medium text-gray-700 mb-2">
                Code postal *
              </label>
              <input
                {...register('postal_code')}
                type="text"
                id="postal_code"
                className="input-field"
                placeholder="33000"
                maxLength={5}
              />
              {errors.postal_code && (
                <p className="mt-1 text-sm text-red-600">{errors.postal_code.message}</p>
              )}
            </div>

            {/* Distance domicile-travail */}
            <div>
              <label htmlFor="km" className="block text-sm font-medium text-gray-700 mb-2">
                Distance domicile-travail (km) *
              </label>
              <input
                {...register('km', { valueAsNumber: true })}
                type="number"
                id="km"
                className="input-field"
                placeholder="15"
                min="0"
                max="200"
              />
              {errors.km && (
                <p className="mt-1 text-sm text-red-600">{errors.km.message}</p>
              )}
            </div>

            {/* Opt-in */}
            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  {...register('optin')}
                  type="checkbox"
                  id="optin"
                  className="w-4 h-4 text-primary-600 bg-gray-100 border-gray-300 rounded focus:ring-primary-500 focus:ring-2"
                />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="optin" className="text-gray-700">
                  J&apos;accepte de recevoir des informations sur les vélos électriques et les offres Neold
                </label>
              </div>
            </div>

            {/* Honeypot */}
            <input
              type="text"
              name="website"
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
            />

            {/* Submit */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Envoi en cours...' : 'Continuer vers les simulateurs'}
              </button>
              <Link href="/" className="btn-secondary text-center">
                Retour à l&apos;accueil
              </Link>
            </div>
          </form>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">Prochaines étapes :</h3>
            <ul className="text-sm text-blue-800 space-y-1">
                <li>• Simulateur TCO pour comparer neuf vs reconditionné</li>
                <li>• Simulateur FMD pour les entreprises</li>
                <li>• Planification d&apos;un RDV gratuit</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
