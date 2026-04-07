import { useState } from 'react';
import { SubscriptionData } from '../ClientInterface';

interface Phase5SouscriptionProps {
  data: SubscriptionData;
  onComplete: (data: SubscriptionData) => void;
  onBack: () => void;
}

const paymentMethods = [
  {
    id: 'wave',
    name: 'Wave',
    icon: '💳',
    color: '#00A0E3',
    options: ['Wave Mobile', 'Carte Visa Wave', 'Carte bancaire Wave'],
  },
  {
    id: 'orange',
    name: 'Orange Money',
    icon: '🟠',
    color: '#FF7900',
    options: ['Orange Money'],
  },
  {
    id: 'mtn',
    name: 'MTN Mobile Money',
    icon: '🟡',
    color: '#FFCC00',
    options: ['MTN Mobile Money'],
  },
  {
    id: 'moov',
    name: 'Moov Money',
    icon: '🔵',
    color: '#0066CC',
    options: ['Moov Money'],
  },
  {
    id: 'bank',
    name: 'Virement bancaire',
    icon: '🏦',
    color: '#076834',
    options: ['RIB', 'Djamo'],
  },
];

export default function Phase5Souscription({ data, onComplete, onBack }: Phase5SouscriptionProps) {
  const [selectedMethod, setSelectedMethod] = useState('');
  const [selectedOption, setSelectedOption] = useState('');
  const [processing, setProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [clientId, setClientId] = useState('');

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('fr-FR').format(value);
  };

  const handlePayment = () => {
    if (!selectedMethod || !selectedOption) {
      alert('Veuillez sélectionner une méthode de paiement');
      return;
    }

    setProcessing(true);

    setTimeout(() => {
      const generatedId = `YAKO${Date.now().toString().slice(-8)}`;
      setClientId(generatedId);
      setProcessing(false);
      setPaymentSuccess(true);

      onComplete({
        ...data,
        id: generatedId,
        status: 'payment_confirmed',
      });
    }, 3000);
  };

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#076834] to-[#054d26] flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-[#F7A400] to-[#E09500] p-8 text-white text-center">
            <div className="text-7xl mb-4">✅</div>
            <h1 style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: '2rem' }}>
              Paiement confirmé !
            </h1>
            <p className="mt-2 opacity-90">Votre souscription est complète</p>
          </div>

          <div className="p-8">
            <div className="text-center mb-8">
              <div className="text-sm text-gray-600 mb-2">Votre identifiant client</div>
              <div
                className="inline-block px-6 py-3 bg-[#076834]/10 rounded-xl border-2 border-[#076834]"
                style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: '1.5rem', color: '#076834' }}
              >
                {clientId}
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Prime {data.proposal?.frequency === 'monthly' ? 'mensuelle' : 'annuelle'}</span>
                  <span style={{ fontWeight: 700, color: '#F7A400', fontSize: '1.25rem' }}>
                    {formatCurrency(data.proposal?.premium || 0)} FCFA
                  </span>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Capital assuré</span>
                  <span style={{ fontWeight: 700, color: '#076834' }}>
                    {formatCurrency(data.proposal?.capital || 0)} FCFA
                  </span>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Méthode de paiement</span>
                  <span style={{ fontWeight: 600 }}>
                    {paymentMethods.find((m) => m.id === selectedMethod)?.name} - {selectedOption}
                  </span>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Date et heure</span>
                  <span style={{ fontWeight: 600 }}>
                    {new Date().toLocaleDateString('fr-FR')} à {new Date().toLocaleTimeString('fr-FR')}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-8">
              <div className="p-4 bg-green-50 border-2 border-green-200 rounded-xl">
                <div className="flex items-start gap-3">
                  <div className="text-2xl">📧</div>
                  <div>
                    <p className="text-sm" style={{ fontWeight: 600, color: '#076834' }}>
                      Email de confirmation envoyé
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      Consultez {data.identity?.email}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-xl">
                <div className="flex items-start gap-3">
                  <div className="text-2xl">📄</div>
                  <div>
                    <p className="text-sm" style={{ fontWeight: 600, color: '#076834' }}>
                      Contrat PDF généré
                    </p>
                    <button className="text-xs text-blue-600 hover:underline mt-1" style={{ fontWeight: 600 }}>
                      📥 Télécharger votre contrat
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-[#F7A400]/10 border-2 border-[#F7A400]/30 rounded-xl">
                <div className="flex items-start gap-3">
                  <div className="text-2xl">🧾</div>
                  <div>
                    <p className="text-sm" style={{ fontWeight: 600, color: '#076834' }}>
                      Reçu de paiement disponible
                    </p>
                    <button className="text-xs hover:underline mt-1" style={{ fontWeight: 600, color: '#F7A400' }}>
                      📥 Télécharger le reçu
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-br from-[#076834]/5 to-[#F7A400]/5 rounded-xl border-2 border-[#076834]/20">
              <h3 className="mb-3" style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
                Prochaines étapes
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#076834]">✓</span>
                  <span>Conservez votre identifiant client <strong>{clientId}</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#076834]">✓</span>
                  <span>Votre première prime sera prélevée le {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('fr-FR')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#076834]">✓</span>
                  <span>Vous recevrez un rappel par SMS 3 jours avant chaque échéance</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 text-center">
              <p className="text-sm text-gray-600">
                Besoin d'aide ? Contactez-nous au <strong>+225 27 20 00 00 00</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
            Phase 5 — Souscription
          </h1>
          <p className="opacity-90 mt-2">Finalisez votre souscription avec le paiement</p>

          <div className="flex gap-2 mt-6">
            {[1, 2, 3, 4, 5].map((num) => (
              <div
                key={num}
                className={`h-1 flex-1 rounded-full ${
                  num <= 5 ? 'bg-[#F7A400]' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="md:col-span-2 bg-white rounded-2xl shadow-lg p-6">
            <h2 className="mb-6" style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
              Choisissez votre méthode de paiement
            </h2>

            <div className="space-y-4 mb-6">
              {paymentMethods.map((method) => (
                <div key={method.id}>
                  <button
                    onClick={() => {
                      setSelectedMethod(method.id);
                      setSelectedOption(method.options[0]);
                    }}
                    className={`w-full p-4 border-2 rounded-xl text-left transition-all hover:shadow-md ${
                      selectedMethod === method.id
                        ? 'border-[#076834] bg-[#076834]/5'
                        : 'border-gray-200 hover:border-[#076834]/30'
                    }`}
                    style={{ minHeight: '44px' }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{method.icon}</div>
                      <div className="flex-1">
                        <div style={{ fontWeight: 600, color: method.color }}>{method.name}</div>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          selectedMethod === method.id
                            ? 'border-[#076834] bg-[#076834]'
                            : 'border-gray-300'
                        }`}
                      >
                        {selectedMethod === method.id && (
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="white">
                            <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="2" fill="none" />
                          </svg>
                        )}
                      </div>
                    </div>
                  </button>

                  {selectedMethod === method.id && method.options.length > 1 && (
                    <div className="mt-3 ml-12 space-y-2">
                      {method.options.map((option) => (
                        <button
                          key={option}
                          onClick={() => setSelectedOption(option)}
                          className={`w-full p-3 border rounded-lg text-left text-sm transition-all ${
                            selectedOption === option
                              ? 'border-[#076834] bg-[#076834]/5'
                              : 'border-gray-200 hover:border-[#076834]/30'
                          }`}
                          style={{ fontWeight: 600, minHeight: '44px' }}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {processing && (
              <div className="p-8 bg-[#F7A400]/10 rounded-xl text-center">
                <div className="text-5xl mb-4">💳</div>
                <p style={{ fontWeight: 600, color: '#F7A400' }}>
                  Traitement du paiement en cours...
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  Veuillez patienter quelques instants
                </p>
                <div className="mt-4 flex justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#F7A400]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-[#F7A400] to-[#E09500] text-white rounded-2xl shadow-lg p-6">
            <h2 className="mb-6" style={{ fontFamily: 'Sora', fontWeight: 700 }}>
              Montant à payer
            </h2>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6">
              <div className="text-center">
                <div className="text-sm opacity-90 mb-2">
                  Prime {data.proposal?.frequency === 'monthly' ? 'mensuelle' : data.proposal?.frequency === 'quarterly' ? 'trimestrielle' : data.proposal?.frequency === 'semiannual' ? 'semestrielle' : 'annuelle'}
                </div>
                <div
                  className="mb-2"
                  style={{
                    fontFamily: 'Sora',
                    fontWeight: 800,
                    fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                  }}
                >
                  {formatCurrency(data.proposal?.premium || 0)}
                </div>
                <div className="text-lg" style={{ fontWeight: 700 }}>
                  FCFA
                </div>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between py-2 border-b border-white/20">
                <span className="opacity-90">Capital assuré</span>
                <span style={{ fontWeight: 600 }}>
                  {formatCurrency(data.proposal?.capital || 0)} FCFA
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-white/20">
                <span className="opacity-90">Durée</span>
                <span style={{ fontWeight: 600 }}>{data.proposal?.duration} ans</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="opacity-90">Fréquence</span>
                <span style={{ fontWeight: 600 }}>
                  {data.proposal?.frequency === 'monthly' ? 'Mensuel' : data.proposal?.frequency === 'quarterly' ? 'Trimestriel' : data.proposal?.frequency === 'semiannual' ? 'Semestriel' : 'Annuel'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={onBack}
            disabled={processing}
            className="px-6 py-3 rounded-xl border-2 border-gray-300 bg-white text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
            style={{ fontWeight: 600, minHeight: '44px' }}
          >
            ← Retour
          </button>
          <button
            onClick={handlePayment}
            disabled={!selectedMethod || !selectedOption || processing}
            className="flex-1 px-8 py-3 rounded-xl text-white transition-all hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              backgroundColor: '#F7A400',
              fontWeight: 600,
              minHeight: '44px',
            }}
          >
            💳 Payer ma prime
          </button>
        </div>
      </div>
    </div>
  );
}
