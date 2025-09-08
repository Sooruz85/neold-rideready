'use client'

export function ProofBadges() {
  const badges = [
    {
      icon: '🛡️',
      title: 'Garantie 1 an',
      description: 'Sur tous nos vélos reconditionnés',
    },
    {
      icon: '🏭',
      title: 'Reconditionné à Bordeaux',
      description: 'Expertise locale et savoir-faire français',
    },
    {
      icon: '✅',
      title: 'Tests qualité rigoureux',
      description: 'Chaque vélo est testé et certifié',
    },
    {
      icon: '🌱',
      title: 'Écologique',
      description: 'Réduction de 80% de l\'empreinte CO2',
    },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
      {badges.map((badge, index) => (
        <div key={index} className="text-center p-4 bg-white rounded-lg shadow-sm border border-gray-100">
          <div className="text-3xl mb-2">{badge.icon}</div>
          <h3 className="font-semibold text-gray-900 text-sm mb-1">{badge.title}</h3>
          <p className="text-xs text-gray-600">{badge.description}</p>
        </div>
      ))}
    </div>
  )
}
