'use client'

import { useState, useEffect, useCallback } from 'react'
import { trackEvent } from '@/lib/ga'
import calculConfig from '@/config/calcul.json'

interface TCOResult {
  newBike: {
    totalCost: number
    breakdown: {
      purchase: number
      maintenance: number
      insurance: number
      battery: number
      resale: number
    }
    co2: number
  }
  refurbBike: {
    totalCost: number
    breakdown: {
      purchase: number
      maintenance: number
      insurance: number
      battery: number
      resale: number
    }
    co2: number
  }
  savings: {
    cost: number
    co2: number
    percentage: number
  }
}

export function TCOCalculator() {
  const [params, setParams] = useState({
    horizonYears: calculConfig.horizon_years,
    annualKm: 2000,
    newBikePrice: calculConfig.assumptions.new_bike_price,
    refurbBikePrice: calculConfig.assumptions.refurb_bike_price,
    maintenancePerYear: calculConfig.assumptions.maintenance_per_year,
    insurancePerYear: calculConfig.assumptions.insurance_per_year,
    batteryReplacementProb: calculConfig.assumptions.battery_replacement_prob,
    batteryReplacementCost: calculConfig.assumptions.battery_replacement_cost,
    resaleRateNew: calculConfig.assumptions.resale_rate_new,
    resaleRateRefurb: calculConfig.assumptions.resale_rate_refurb,
  })

  const [result, setResult] = useState<TCOResult | null>(null)

  const calculateTCO = useCallback(() => {
    const { horizonYears, annualKm, newBikePrice, refurbBikePrice, maintenancePerYear, insurancePerYear, batteryReplacementProb, batteryReplacementCost, resaleRateNew, resaleRateRefurb } = params

    // Calculate costs
    const newBikeTotal = newBikePrice + (maintenancePerYear + insurancePerYear) * horizonYears + batteryReplacementProb * batteryReplacementCost - (newBikePrice * resaleRateNew)
    const refurbBikeTotal = refurbBikePrice + (maintenancePerYear + insurancePerYear) * horizonYears + batteryReplacementProb * batteryReplacementCost - (refurbBikePrice * resaleRateRefurb)

    // Calculate CO2
    const newBikeCO2 = calculConfig.assumptions.co2_manufacturing_new + (annualKm * horizonYears * calculConfig.assumptions.co2_km_avoided_vs_car_g / 1000)
    const refurbBikeCO2 = calculConfig.assumptions.co2_manufacturing_refurb + (annualKm * horizonYears * calculConfig.assumptions.co2_km_avoided_vs_car_g / 1000)

    const costSavings = newBikeTotal - refurbBikeTotal
    const co2Savings = newBikeCO2 - refurbBikeCO2
    const percentageSavings = (costSavings / newBikeTotal) * 100

    setResult({
      newBike: {
        totalCost: newBikeTotal,
        breakdown: {
          purchase: newBikePrice,
          maintenance: maintenancePerYear * horizonYears,
          insurance: insurancePerYear * horizonYears,
          battery: batteryReplacementProb * batteryReplacementCost,
          resale: -(newBikePrice * resaleRateNew),
        },
        co2: newBikeCO2,
      },
      refurbBike: {
        totalCost: refurbBikeTotal,
        breakdown: {
          purchase: refurbBikePrice,
          maintenance: maintenancePerYear * horizonYears,
          insurance: insurancePerYear * horizonYears,
          battery: batteryReplacementProb * batteryReplacementCost,
          resale: -(refurbBikePrice * resaleRateRefurb),
        },
        co2: refurbBikeCO2,
      },
      savings: {
        cost: costSavings,
        co2: co2Savings,
        percentage: percentageSavings,
      },
    })

    // Track event
    trackEvent('calculate_tco', {
      event_category: 'simulator',
      annual_km: annualKm,
      horizon_years: horizonYears,
    })
  }, [params])

  useEffect(() => {
    calculateTCO()
  }, [calculateTCO])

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
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Paramètres du calcul</h3>
        <div className="grid md:grid-cols-2 gap-6">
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
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Kilomètres annuels
            </label>
            <input
              type="number"
              value={params.annualKm}
              onChange={(e) => handleParamChange('annualKm', Number(e.target.value))}
              className="input-field"
              min="0"
              max="10000"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Prix vélo neuf (€)
            </label>
            <input
              type="number"
              value={params.newBikePrice}
              onChange={(e) => handleParamChange('newBikePrice', Number(e.target.value))}
              className="input-field"
              min="0"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Prix vélo reconditionné (€)
            </label>
            <input
              type="number"
              value={params.refurbBikePrice}
              onChange={(e) => handleParamChange('refurbBikePrice', Number(e.target.value))}
              className="input-field"
              min="0"
            />
          </div>
        </div>
      </div>

      {/* Results */}
      {result && (
        <div className="grid lg:grid-cols-2 gap-8">
          {/* New Bike */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Vélo neuf</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Achat</span>
                <span className="font-medium">{result.newBike.breakdown.purchase.toFixed(0)} €</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Maintenance</span>
                <span className="font-medium">{result.newBike.breakdown.maintenance.toFixed(0)} €</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Assurance</span>
                <span className="font-medium">{result.newBike.breakdown.insurance.toFixed(0)} €</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Batterie (prob.)</span>
                <span className="font-medium">{result.newBike.breakdown.battery.toFixed(0)} €</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Revente</span>
                <span className="font-medium text-green-600">{result.newBike.breakdown.resale.toFixed(0)} €</span>
              </div>
              <hr />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>{result.newBike.totalCost.toFixed(0)} €</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>CO₂</span>
                <span>{result.newBike.co2.toFixed(1)} kg</span>
              </div>
            </div>
          </div>

          {/* Refurb Bike */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Vélo reconditionné</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Achat</span>
                <span className="font-medium">{result.refurbBike.breakdown.purchase.toFixed(0)} €</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Maintenance</span>
                <span className="font-medium">{result.refurbBike.breakdown.maintenance.toFixed(0)} €</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Assurance</span>
                <span className="font-medium">{result.refurbBike.breakdown.insurance.toFixed(0)} €</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Batterie (prob.)</span>
                <span className="font-medium">{result.refurbBike.breakdown.battery.toFixed(0)} €</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Revente</span>
                <span className="font-medium text-green-600">{result.refurbBike.breakdown.resale.toFixed(0)} €</span>
              </div>
              <hr />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>{result.refurbBike.totalCost.toFixed(0)} €</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>CO₂</span>
                <span>{result.refurbBike.co2.toFixed(1)} kg</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Savings Summary */}
      {result && (
        <div className="card bg-green-50 border-green-200">
          <h3 className="text-lg font-semibold text-green-900 mb-4">Économies avec le reconditionné</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {result.savings.cost.toFixed(0)} €
              </div>
              <div className="text-sm text-green-700">Économies financières</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {result.savings.percentage.toFixed(0)}%
              </div>
              <div className="text-sm text-green-700">Réduction des coûts</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {result.savings.co2.toFixed(0)} kg
              </div>
              <div className="text-sm text-green-700">CO₂ évité</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
