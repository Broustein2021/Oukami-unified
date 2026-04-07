import { useState, useEffect } from 'react';
import { SubscriptionData } from '../ClientInterface';

interface Phase3PropositionProps {
  data: SubscriptionData;
  onNext: (data: SubscriptionData) => void;
  onBack: () => void;
}

const products = {
  eternite: { name: 'YAKO Éternité', rate: 0.035, minCapital: 1000000, maxCapital: 100000000 },
  soutra: { name: 'YAKO Soutra', rate: 0.025, minCapital: 500000, maxCapital: 50000000 },
  doihoo: { name: 'Doihoo', rate: 0.045, minCapital: 2000000, maxCapital: 200000000 },
  cadence: { name: 'Cadence Éducation', rate: 0.03, minCapital: 500000, maxCapital: 50000000 },
};

export default function Phase3Proposition({ data, onNext, onBack }: Phase3PropositionProps) {
  const productKey = data.product as keyof typeof products;
  const product = products[productKey];

  const [capital, setCapital] = useState(data.proposal?.capital || 5000000);
  const [duration, setDuration] = useState(data.proposal?.duration || 20);
  const [frequency, setFrequency] = useState(data.proposal?.frequency || 'monthly');
  const [premium, setPremium] = useState(0);

  useEffect(() => {
    const calculatePremium = () => {
      const age = data.identity?.dateOfBirth
        ? new Date().getFullYear() - new Date(data.identity.dateOfBirth).getFullYear()
        : 30;

      const ageMultiplier = 1 + (age - 30) * 0.02;
      const basePremium = capital * product.rate * ageMultiplier;

      const frequencyMultipliers = {
        monthly: 12,
        quarterly: 4,
        semiannual: 2,
        annual: 1,
      };

      const calculated = (basePremium / frequencyMultipliers[frequency as keyof typeof frequencyMultipliers]) / duration;
      setPremium(Math.round(calculated));
    };

    calculatePremium();
  }, [capital, duration, frequency, data.identity?.dateOfBirth, product.rate]);

  const handleSubmit = () => {
    onNext({
      ...data,
      proposal: {
        capital,
        duration,
        frequency,
        premium,
      },
      status: 'proposal_created',
    });
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'decimal',
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="min-h-screen">
      <div
        className="relative bg-gradient-to-br from-[#076834] to-[#054d26] text-white"
        style={{ height: 'clamp(160px, 30vh, 250px)' }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
            backgroundSize: '30px 30px'
          }}></div>
        </div>

        <div className="container mx-auto px-4 h-full flex flex-col justify-center relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl">
              🛡️
            </div>
            <div>
              <div className="text-sm opacity-90">AssuRStable × YAKO</div>
              <div className="text-2xl" style={{ fontFamily: 'Sora', fontWeight: 700 }}>
                YAKO Africa
              </div>
            </div>
          </div>
          <h1 style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
            Phase 3 — Proposition
          </h1>
          <p className="opacity-90 mt-2">Personnalisez votre couverture et simulez votre prime</p>

          <div className="flex gap-2 mt-6">
            {[1, 2, 3, 4, 5].map((num) => (
              <div
                key={num}
                className={`h-1 flex-1 rounded-full ${
                  num <= 3 ? 'bg-[#F7A400]' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="mb-6" style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
              Personnalisation
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm mb-3" style={{ fontWeight: 600, color: '#076834' }}>
                  Capital assuré: {formatCurrency(capital)} FCFA
                </label>
                <input
                  type="range"
                  min={product.minCapital}
                  max={product.maxCapital}
                  step={100000}
                  value={capital}
                  onChange={(e) => setCapital(Number(e.target.value))}
                  className="w-full h-3 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #076834 0%, #076834 ${
                      ((capital - product.minCapital) / (product.maxCapital - product.minCapital)) * 100
                    }%, #e5e7eb ${
                      ((capital - product.minCapital) / (product.maxCapital - product.minCapital)) * 100
                    }%, #e5e7eb 100%)`,
                  }}
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>{formatCurrency(product.minCapital)}</span>
                  <span>{formatCurrency(product.maxCapital)}</span>
                </div>
              </div>

              <div>
                <label className="block text-sm mb-3" style={{ fontWeight: 600, color: '#076834' }}>
                  Durée: {duration} ans
                </label>
                <input
                  type="range"
                  min={5}
                  max={40}
                  step={1}
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full h-3 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #076834 0%, #076834 ${
                      ((duration - 5) / (40 - 5)) * 100
                    }%, #e5e7eb ${((duration - 5) / (40 - 5)) * 100}%, #e5e7eb 100%)`,
                  }}
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>5 ans</span>
                  <span>40 ans</span>
                </div>
              </div>

              <div>
                <label className="block text-sm mb-3" style={{ fontWeight: 600, color: '#076834' }}>
                  Fréquence de paiement
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'monthly', label: 'Mensuel' },
                    { value: 'quarterly', label: 'Trimestriel' },
                    { value: 'semiannual', label: 'Semestriel' },
                    { value: 'annual', label: 'Annuel' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setFrequency(option.value)}
                      className={`py-3 px-4 rounded-xl border-2 transition-all ${
                        frequency === option.value
                          ? 'border-[#076834] bg-[#076834]/5'
                          : 'border-gray-200 hover:border-[#076834]/30'
                      }`}
                      style={{ fontWeight: 600, minHeight: '44px' }}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#F7A400] to-[#E09500] text-white rounded-2xl shadow-lg p-6">
            <h2 className="mb-6" style={{ fontFamily: 'Sora', fontWeight: 700 }}>
              Votre prime calculée
            </h2>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6">
              <div className="text-center">
                <div className="text-sm opacity-90 mb-2">Prime {frequency === 'monthly' ? 'mensuelle' : frequency === 'quarterly' ? 'trimestrielle' : frequency === 'semiannual' ? 'semestrielle' : 'annuelle'}</div>
                <div
                  className="mb-4"
                  style={{
                    fontFamily: 'Sora',
                    fontWeight: 800,
                    fontSize: 'clamp(2rem, 5vw, 3rem)',
                  }}
                >
                  {formatCurrency(premium)} FCFA
                </div>
                <div className="text-sm opacity-90">
                  Prime totale sur {duration} ans: {formatCurrency(premium * duration * (frequency === 'monthly' ? 12 : frequency === 'quarterly' ? 4 : frequency === 'semiannual' ? 2 : 1))} FCFA
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b border-white/20">
                <span className="text-sm opacity-90">Produit</span>
                <span style={{ fontWeight: 600 }}>{product.name}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-white/20">
                <span className="text-sm opacity-90">Capital assuré</span>
                <span style={{ fontWeight: 600 }}>{formatCurrency(capital)} FCFA</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-white/20">
                <span className="text-sm opacity-90">Durée</span>
                <span style={{ fontWeight: 600 }}>{duration} ans</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm opacity-90">Fréquence</span>
                <span style={{ fontWeight: 600 }}>
                  {frequency === 'monthly' ? 'Mensuel' : frequency === 'quarterly' ? 'Trimestriel' : frequency === 'semiannual' ? 'Semestriel' : 'Annuel'}
                </span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-white/10 backdrop-blur-sm rounded-xl">
              <p className="text-sm">
                💡 <strong>Conseil:</strong> Les paiements annuels bénéficient d'une réduction de 5% sur la prime totale.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-4">
          <button
            onClick={onBack}
            className="px-6 py-3 rounded-xl border-2 border-gray-300 bg-white text-gray-700 hover:bg-gray-50 transition-colors"
            style={{ fontWeight: 600, minHeight: '44px' }}
          >
            ← Retour
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-8 py-3 rounded-xl text-white transition-all hover:shadow-lg"
            style={{
              backgroundColor: '#076834',
              fontWeight: 600,
              minHeight: '44px',
            }}
          >
            Valider ma proposition →
          </button>
        </div>
      </div>
    </div>
  );
}
