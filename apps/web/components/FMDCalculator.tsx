'use client'

import { useState, useEffect, useCallback } from 'react'
import { trackEvent } from '@/lib/ga'
import calculConfig from '@/config/calcul.json'

interface FMDResult {
  employee: {
    monthlyContribution: number
    annualContribution: number
    netCost: number
  }
  employer: {
    monthlyContribution: number
    annualContribution: number
    totalCost: number
  }
  total: {
    monthly: number
    annual: number
  }
  savings: {
    vsNewBike: number
    vsPublicTransport: number
  }
}

export function FMDCalculator() {
  const [params, setParams] = useState({
    bikePrice: calculConfig.assumptions.refurb_bike_price,
    fmdAmount: 500, // Montant FMD annuel
    employeeContribution: 0.1, // 10% de participation salarié
    horizonYears: calculConfig.horizon_years,
    publicTransportCost: 50, // Coût transport public mensuel
  })

  const [result, setResult] = useState<FMDResult | null>(null)

  const calculateFMD = useCallback(() => {
    const { bikePrice, fmdAmount, employeeContribution, horizonYears, publicTransportCost } = params

    // Calcul des contributions
    const employeeMonthlyContribution = (bikePrice * employeeContribution) / 12
    const employeeAnnualContribution = bikePrice * employeeContribution
    const employeeNetCost = bikePrice - fmdAmount

    const employerMonthlyContribution = bikePrice / 12
    const employerAnnualContribution = bikePrice
    const employerTotalCost = bikePrice

    const totalMonthly = employeeMonthlyContribution + employerMonthlyContribution
    const totalAnnual = employeeAnnualContribution + employerAnnualContribution

    // Économies
    const vsNewBike = (calculConfig.assumptions.new_bike_price - bikePrice) * horizonYears
    const vsPublicTransport = (publicTransportCost * 12 - totalMonthly * 12) * horizonYears

    setResult({
      employee: {
        monthlyContribution: employeeMonthlyContribution,
        annualContribution: employeeAnnualContribution,
        netCost: employeeNetCost,
      },
      employer: {
        monthlyContribution: employerMonthlyContribution,
        annualContribution: employerAnnualContribution,
        totalCost: employerTotalCost,
      },
      total: {
        monthly: totalMonthly,
        annual: totalAnnual,
      },
      savings: {
        vsNewBike: vsNewBike,
        vsPublicTransport: vsPublicTransport,
      },
    })

    // Track event
    trackEvent('calculate_fmd', {
      event_category: 'simulator',
      bike_price: bikePrice,
      fmd_amount: fmdAmount,
      horizon_years: horizonYears,
    })
  }, [params])

  useEffect(() => {
    calculateFMD()
  }, [calculateFMD])

  const handleParamChange = (key: string, value: number) => {
    setParams(prev => ({
      ...prev,
      [key]: value,
    }))
  }

  return (
    <div className="space-y-8">
      {/* Parameters */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Paramètres du calcul FMD</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Prix du vélo (€)
            </label>
            <input
              type="number"
              value={params.bikePrice}
              onChange={(e) => handleParamChange('bikePrice', Number(e.target.value))}
              className="input-field"
              min="0"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Montant FMD annuel (€)
            </label>
            <input
              type="number"
              value={params.fmdAmount}
              onChange={(e) => handleParamChange('fmdAmount', Number(e.target.value))}
              className="input-field"
              min="0"
              max="600"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Participation salarié (%)
            </label>
            <input
              type="number"
              value={params.employeeContribution * 100}
              onChange={(e) => handleParamChange('employeeContribution', Number(e.target.value) / 100)}
              className="input-field"
              min="0"
              max="100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Horizon (années)
            </label>
            <input
              type="number"
              value={params.horizonYears}
              onChange={(e) => handleParamChange('horizonYears', Number(e.target.value))}
              className="input-field"
              min="1"
              max="10"
            />
          </div>
        </div>
      </div>

      {/* Results */}
      {result && (
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Employee */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Salarié</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Prix du vélo</span>
                <span className="font-medium">{params.bikePrice.toFixed(0)} €</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Participation salarié</span>
                <span className="font-medium">{result.employee.annualContribution.toFixed(0)} €</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">FMD (prise en charge)</span>
                <span className="font-medium text-green-600">-{params.fmdAmount} €</span>
              </div>
              <hr />
              <div className="flex justify-between text-lg font-bold">
                <span>Coût net salarié</span>
                <span>{result.employee.netCost.toFixed(0)} €</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Mensuel</span>
                <span>{result.employee.monthlyContribution.toFixed(0)} €</span>
              </div>
            </div>
          </div>

          {/* Employer */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Employeur</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Coût total vélo</span>
                <span className="font-medium">{result.employer.totalCost.toFixed(0)} €</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">FMD (déductible)</span>
                <span className="font-medium text-green-600">-{params.fmdAmount} €</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Charges sociales (25%)</span>
                <span className="font-medium text-red-600">+{(params.fmdAmount * 0.25).toFixed(0)} €</span>
              </div>
              <hr />
              <div className="flex justify-between text-lg font-bold">
                <span>Coût net employeur</span>
                <span>{(params.fmdAmount * 0.25).toFixed(0)} €</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Mensuel</span>
                <span>{result.employer.monthlyContribution.toFixed(0)} €</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Savings Summary */}
      {result && (
        <div className="card bg-blue-50 border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">Économies et avantages</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-blue-800 mb-2">Économies financières</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-blue-700">vs vélo neuf (3 ans)</span>
                  <span className="font-medium text-blue-900">{result.savings.vsNewBike.toFixed(0)} €</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-700">vs transport public (3 ans)</span>
                  <span className="font-medium text-blue-900">{result.savings.vsPublicTransport.toFixed(0)} €</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-blue-800 mb-2">Avantages FMD</h4>
              <ul className="space-y-1 text-blue-700 text-sm">
                <li>• Déductible des charges sociales</li>
                <li>• Exonéré d&apos;impôt sur le revenu</li>
                <li>• Jusqu&apos;à 600€ par an</li>
                <li>• Engagement 3 ans minimum</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Info Box */}
      <div className="card bg-yellow-50 border-yellow-200">
        <h3 className="text-lg font-semibold text-yellow-900 mb-2">Informations importantes</h3>
        <div className="text-yellow-800 text-sm space-y-2">
          <p>• Le FMD est un avantage fiscal pour les entreprises qui souhaitent favoriser les mobilités durables</p>
          <p>• L&apos;employeur peut déduire le montant du FMD de ses charges sociales</p>
          <p>• Le salarié ne paie pas d&apos;impôt sur le revenu sur le montant du FMD</p>
          <p>• Engagement minimum de 3 ans pour le salarié</p>
        </div>
      </div>
    </div>
  )
}
