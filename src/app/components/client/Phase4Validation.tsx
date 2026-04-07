import { useState } from 'react';
import { SubscriptionData } from '../ClientInterface';
import OTPInput from '../OTPInput';

interface Phase4ValidationProps {
  data: SubscriptionData;
  onNext: (data: SubscriptionData) => void;
  onBack: () => void;
  onModify: (phase: number) => void;
}

export default function Phase4Validation({ data, onNext, onBack, onModify }: Phase4ValidationProps) {
  const [showOTP, setShowOTP] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [showBiometric, setShowBiometric] = useState(false);
  const [signed, setSigned] = useState(false);
  const [emailContract, setEmailContract] = useState(true);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('fr-FR').format(value);
  };

  const handleSendOTP = () => {
    setOtpSent(true);
    setShowOTP(true);
    setTimeout(() => {
      alert('Code OTP envoyé au ' + data.identity?.phone);
    }, 500);
  };

  const handleVerifyOTP = (code: string) => {
    if (code.length === 6) {
      setTimeout(() => {
        setOtpVerified(true);
        setShowOTP(false);
      }, 1000);
    }
  };

  const handleBiometric = () => {
    setShowBiometric(true);
    setTimeout(() => {
      setShowBiometric(false);
      setOtpVerified(true);
    }, 2000);
  };

  const handleSign = () => {
    if (!otpVerified) {
      alert('Veuillez d\'abord vérifier votre identité via OTP ou empreinte digitale');
      return;
    }
    setSigned(true);
  };

  const handleSubmit = () => {
    if (!signed) {
      alert('Veuillez signer électroniquement votre contrat');
      return;
    }

    onNext({
      ...data,
      status: 'validated',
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
            Phase 4 — Validation
          </h1>
          <p className="opacity-90 mt-2">Vérification et signature électronique de votre contrat</p>

          <div className="flex gap-2 mt-6">
            {[1, 2, 3, 4, 5].map((num) => (
              <div
                key={num}
                className={`h-1 flex-1 rounded-full ${
                  num <= 4 ? 'bg-[#F7A400]' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-6">
          <h2 className="mb-6" style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
            Récapitulatif de votre souscription
          </h2>

          <div className="space-y-6">
            <div className="p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm" style={{ fontWeight: 600, color: '#076834' }}>
                  Informations personnelles
                </h3>
                <button
                  onClick={() => onModify(1)}
                  className="text-sm text-[#076834] hover:underline"
                  style={{ fontWeight: 600 }}
                >
                  Modifier
                </button>
              </div>
              <div className="grid md:grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-gray-600">Nom:</span>{' '}
                  <span style={{ fontWeight: 600 }}>
                    {data.identity?.firstName} {data.identity?.lastName}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">NNI:</span>{' '}
                  <span style={{ fontWeight: 600 }}>{data.identity?.nni}</span>
                </div>
                <div>
                  <span className="text-gray-600">Téléphone:</span>{' '}
                  <span style={{ fontWeight: 600 }}>{data.identity?.phone}</span>
                </div>
                <div>
                  <span className="text-gray-600">Email:</span>{' '}
                  <span style={{ fontWeight: 600 }}>{data.identity?.email}</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm" style={{ fontWeight: 600, color: '#076834' }}>
                  Bénéficiaires
                </h3>
                <button
                  onClick={() => onModify(2)}
                  className="text-sm text-[#076834] hover:underline"
                  style={{ fontWeight: 600 }}
                >
                  Modifier
                </button>
              </div>
              <div className="space-y-2">
                {data.beneficiaries?.map((beneficiary, index) => (
                  <div key={index} className="text-sm flex items-center justify-between">
                    <span>
                      <span style={{ fontWeight: 600 }}>{beneficiary.name}</span>
                      <span className="text-gray-600"> ({beneficiary.relationship})</span>
                    </span>
                    <span style={{ fontWeight: 600, color: '#076834' }}>{beneficiary.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-gradient-to-br from-[#F7A400]/10 to-[#F7A400]/5 border-2 border-[#F7A400]/30 rounded-xl">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm" style={{ fontWeight: 600, color: '#076834' }}>
                  Votre proposition
                </h3>
                <button
                  onClick={() => onModify(3)}
                  className="text-sm text-[#076834] hover:underline"
                  style={{ fontWeight: 600 }}
                >
                  Modifier
                </button>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-gray-600 mb-1">Capital assuré</div>
                  <div style={{ fontWeight: 700, color: '#076834', fontSize: '1.25rem' }}>
                    {formatCurrency(data.proposal?.capital || 0)} FCFA
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-600 mb-1">Prime {data.proposal?.frequency === 'monthly' ? 'mensuelle' : 'annuelle'}</div>
                  <div style={{ fontWeight: 700, color: '#F7A400', fontSize: '1.25rem' }}>
                    {formatCurrency(data.proposal?.premium || 0)} FCFA
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-600 mb-1">Durée</div>
                  <div style={{ fontWeight: 600 }}>{data.proposal?.duration} ans</div>
                </div>
                <div>
                  <div className="text-xs text-gray-600 mb-1">Fréquence de paiement</div>
                  <div style={{ fontWeight: 600 }}>
                    {data.proposal?.frequency === 'monthly' ? 'Mensuel' : data.proposal?.frequency === 'quarterly' ? 'Trimestriel' : data.proposal?.frequency === 'semiannual' ? 'Semestriel' : 'Annuel'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-xl">
            <div className="flex items-start gap-3">
              <div className="text-2xl">📄</div>
              <div>
                <h3 className="text-sm mb-2" style={{ fontWeight: 600, color: '#076834' }}>
                  Conditions Générales et Particulières
                </h3>
                <button className="text-sm text-blue-600 hover:underline" style={{ fontWeight: 600 }}>
                  📥 Télécharger le PDF (Simulé)
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={emailContract}
                onChange={(e) => setEmailContract(e.target.checked)}
                className="w-5 h-5 rounded border-gray-300"
              />
              <span className="text-sm">
                J'accepte de recevoir mon contrat par email à <strong>{data.identity?.email}</strong>
              </span>
            </label>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-6">
          <h2 className="mb-6" style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
            Vérification d'identité
          </h2>

          {!otpVerified ? (
            <div className="space-y-4">
              {!otpSent ? (
                <div className="grid md:grid-cols-2 gap-4">
                  <button
                    onClick={handleSendOTP}
                    className="p-6 border-2 border-[#076834] rounded-xl hover:bg-[#076834]/5 transition-all"
                    style={{ minHeight: '44px' }}
                  >
                    <div className="text-4xl mb-3">📱</div>
                    <h3 className="mb-2" style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
                      OTP par SMS
                    </h3>
                    <p className="text-sm text-gray-600">
                      Recevoir un code à 6 chiffres sur votre téléphone
                    </p>
                  </button>

                  <button
                    onClick={handleBiometric}
                    className="p-6 border-2 border-[#F7A400] rounded-xl hover:bg-[#F7A400]/5 transition-all"
                    style={{ minHeight: '44px' }}
                  >
                    <div className="text-4xl mb-3">👆</div>
                    <h3 className="mb-2" style={{ fontFamily: 'Sora', fontWeight: 600, color: '#F7A400' }}>
                      Empreinte digitale
                    </h3>
                    <p className="text-sm text-gray-600">
                      Authentification biométrique rapide
                    </p>
                  </button>
                </div>
              ) : (
                <div className="text-center py-6">
                  <div className="text-5xl mb-4">📱</div>
                  <p className="mb-6" style={{ fontWeight: 600, color: '#076834' }}>
                    Code OTP envoyé au {data.identity?.phone}
                  </p>
                  <OTPInput length={6} onChange={handleVerifyOTP} />
                  <button
                    onClick={handleSendOTP}
                    className="mt-4 text-sm text-[#076834] hover:underline"
                    style={{ fontWeight: 600 }}
                  >
                    Renvoyer le code
                  </button>
                </div>
              )}

              {showBiometric && (
                <div className="text-center py-8 bg-[#F7A400]/10 rounded-xl">
                  <div className="text-6xl mb-4">👆</div>
                  <p style={{ fontWeight: 600, color: '#F7A400' }}>
                    Posez votre doigt sur le capteur...
                  </p>
                  <div className="mt-4 flex justify-center">
                    <div className="animate-pulse rounded-full h-16 w-16 bg-[#F7A400]/30"></div>
                  </div>
                </div>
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

        {otpVerified && (
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-6">
            <h2 className="mb-6" style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
              Signature électronique
            </h2>

            {!signed ? (
              <div className="text-center">
                <div className="mb-6 p-6 border-2 border-dashed border-gray-300 rounded-xl">
                  <div className="text-5xl mb-4">✍️</div>
                  <p className="text-sm text-gray-600 mb-4">
                    En cliquant sur "Signer électroniquement", vous acceptez les conditions générales et particulières de votre contrat d'assurance.
                  </p>
                </div>
                <button
                  onClick={handleSign}
                  className="px-8 py-3 rounded-xl text-white transition-all hover:shadow-lg"
                  style={{
                    backgroundColor: '#F7A400',
                    fontWeight: 600,
                    minHeight: '44px',
                  }}
                >
                  ✍️ Signer électroniquement
                </button>
              </div>
            ) : (
              <div className="text-center py-4">
                <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green-100 text-green-700">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                  </svg>
                  <span style={{ fontWeight: 600 }}>Contrat signé électroniquement</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Le {new Date().toLocaleDateString('fr-FR')} à {new Date().toLocaleTimeString('fr-FR')}
                </p>
              </div>
            )}
          </div>
        )}

        <div className="flex gap-4">
          <button
            onClick={onBack}
            className="px-6 py-3 rounded-xl border-2 border-gray-300 bg-white text-gray-700 hover:bg-gray-50 transition-colors"
            style={{ fontWeight: 600, minHeight: '44px' }}
          >
            ← Retour
          </button>
          <button
            onClick={handleSubmit}
            disabled={!signed}
            className="flex-1 px-8 py-3 rounded-xl text-white transition-all hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              backgroundColor: '#076834',
              fontWeight: 600,
              minHeight: '44px',
            }}
          >
            Continuer vers le paiement →
          </button>
        </div>
      </div>
    </div>
  );
}
