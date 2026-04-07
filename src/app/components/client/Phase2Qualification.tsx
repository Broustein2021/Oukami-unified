import { useState } from 'react';
import { SubscriptionData } from '../ClientInterface';

interface Phase2QualificationProps {
  data: SubscriptionData;
  onNext: (data: SubscriptionData) => void;
  onBack: () => void;
}

export default function Phase2Qualification({ data, onNext, onBack }: Phase2QualificationProps) {
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(!!data.beneficiaries);
  const [beneficiaries, setBeneficiaries] = useState(
    data.beneficiaries || [{ name: '', relationship: '', percentage: 100 }]
  );

  const handleVerify = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setVerified(true);
    }, 2000);
  };

  const addBeneficiary = () => {
    setBeneficiaries([...beneficiaries, { name: '', relationship: '', percentage: 0 }]);
  };

  const removeBeneficiary = (index: number) => {
    setBeneficiaries(beneficiaries.filter((_, i) => i !== index));
  };

  const updateBeneficiary = (index: number, field: string, value: string | number) => {
    const updated = [...beneficiaries];
    updated[index] = { ...updated[index], [field]: value };
    setBeneficiaries(updated);
  };

  const totalPercentage = beneficiaries.reduce((sum, b) => sum + Number(b.percentage || 0), 0);

  const handleSubmit = () => {
    if (totalPercentage !== 100) {
      alert('La somme des pourcentages doit être égale à 100%');
      return;
    }

    if (beneficiaries.some((b) => !b.name || !b.relationship)) {
      alert('Veuillez compléter tous les bénéficiaires');
      return;
    }

    onNext({
      ...data,
      beneficiaries,
      status: 'qualified',
    });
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
            Phase 2 — Qualification
          </h1>
          <p className="opacity-90 mt-2">Vérification et enregistrement des bénéficiaires</p>

          <div className="flex gap-2 mt-6">
            {[1, 2, 3, 4, 5].map((num) => (
              <div
                key={num}
                className={`h-1 flex-1 rounded-full ${
                  num <= 2 ? 'bg-[#F7A400]' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-6">
          <h2 className="mb-6" style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
            Vérification d'identité
          </h2>

          <div className="p-4 bg-gray-50 rounded-xl mb-6">
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Nom complet:</span>
                <span className="ml-2" style={{ fontWeight: 600 }}>
                  {data.identity?.firstName} {data.identity?.lastName}
                </span>
              </div>
              <div>
                <span className="text-gray-600">NNI:</span>
                <span className="ml-2" style={{ fontWeight: 600 }}>
                  {data.identity?.nni}
                </span>
              </div>
              <div>
                <span className="text-gray-600">Date de naissance:</span>
                <span className="ml-2" style={{ fontWeight: 600 }}>
                  {data.identity?.dateOfBirth}
                </span>
              </div>
              <div>
                <span className="text-gray-600">Téléphone:</span>
                <span className="ml-2" style={{ fontWeight: 600 }}>
                  {data.identity?.phone}
                </span>
              </div>
            </div>
          </div>

          {!verified ? (
            <div className="text-center">
              {verifying ? (
                <div className="py-8">
                  <div className="text-5xl mb-4">⏳</div>
                  <p style={{ color: '#076834', fontWeight: 600 }}>
                    Vérification ONECI en cours...
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    Contrôle LCB/FT et validation des informations
                  </p>
                  <div className="mt-4 flex justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#076834]"></div>
                  </div>
                </div>
              ) : (
                <button
                  onClick={handleVerify}
                  className="px-8 py-3 rounded-xl text-white transition-all hover:shadow-lg"
                  style={{
                    backgroundColor: '#076834',
                    fontWeight: 600,
                    minHeight: '44px',
                  }}
                >
                  🔍 Lancer la vérification
                </button>
              )}
            </div>
          ) : (
            <div className="text-center py-4">
              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green-100 text-green-700">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                </svg>
                <span style={{ fontWeight: 600 }}>Identité vérifiée</span>
              </div>
            </div>
          )}
        </div>

        {verified && (
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
                Bénéficiaires et ayants droit
              </h2>
              <button
                onClick={addBeneficiary}
                className="text-sm px-4 py-2 rounded-lg border-2 border-[#076834] text-[#076834] hover:bg-[#076834] hover:text-white transition-colors"
                style={{ fontWeight: 600, minHeight: '44px' }}
              >
                + Ajouter
              </button>
            </div>

            <div className="space-y-4">
              {beneficiaries.map((beneficiary, index) => (
                <div
                  key={index}
                  className="p-4 border-2 border-gray-200 rounded-xl hover:border-[#076834]/30 transition-colors"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm" style={{ fontWeight: 600, color: '#076834' }}>
                      Bénéficiaire {index + 1}
                    </span>
                    {beneficiaries.length > 1 && (
                      <button
                        onClick={() => removeBeneficiary(index)}
                        className="text-red-600 hover:text-red-700 text-sm"
                        style={{ fontWeight: 600 }}
                      >
                        Retirer
                      </button>
                    )}
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm mb-2">Nom complet</label>
                      <input
                        type="text"
                        value={beneficiary.name}
                        onChange={(e) => updateBeneficiary(index, 'name', e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-[#076834] focus:outline-none"
                        placeholder="Nom du bénéficiaire"
                        style={{ minHeight: '44px' }}
                      />
                    </div>

                    <div>
                      <label className="block text-sm mb-2">Lien de parenté</label>
                      <select
                        value={beneficiary.relationship}
                        onChange={(e) => updateBeneficiary(index, 'relationship', e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-[#076834] focus:outline-none"
                        style={{ minHeight: '44px' }}
                      >
                        <option value="">Sélectionner</option>
                        <option value="conjoint">Conjoint(e)</option>
                        <option value="enfant">Enfant</option>
                        <option value="parent">Parent</option>
                        <option value="frere_soeur">Frère/Sœur</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm mb-2">Part (%)</label>
                      <input
                        type="number"
                        value={beneficiary.percentage}
                        onChange={(e) => updateBeneficiary(index, 'percentage', Number(e.target.value))}
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-[#076834] focus:outline-none"
                        min="0"
                        max="100"
                        style={{ minHeight: '44px' }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-[#FDF8F2] rounded-xl">
              <div className="flex items-center justify-between">
                <span className="text-sm" style={{ fontWeight: 600 }}>
                  Total des parts:
                </span>
                <span
                  className="text-xl"
                  style={{
                    fontWeight: 700,
                    color: totalPercentage === 100 ? '#076834' : '#d4183d',
                  }}
                >
                  {totalPercentage}%
                </span>
              </div>
              {totalPercentage !== 100 && (
                <p className="text-sm text-red-600 mt-2">
                  ⚠️ La somme des parts doit être égale à 100%
                </p>
              )}
            </div>

            <div className="mt-8 flex gap-4">
              <button
                onClick={onBack}
                className="px-6 py-3 rounded-xl border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                style={{ fontWeight: 600, minHeight: '44px' }}
              >
                ← Retour
              </button>
              <button
                onClick={handleSubmit}
                disabled={totalPercentage !== 100}
                className="flex-1 px-8 py-3 rounded-xl text-white transition-all hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  backgroundColor: '#076834',
                  fontWeight: 600,
                  minHeight: '44px',
                }}
              >
                Continuer →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
