import { useState } from 'react';
import { SubscriptionData } from '../ClientInterface';

interface Phase1DemandeProps {
  data: SubscriptionData;
  onNext: (data: SubscriptionData) => void;
}

const products = [
  {
    id: 'eternite',
    name: 'YAKO Éternité',
    description: 'Protection vie entière avec capital garanti',
    icon: '♾️',
    minCapital: 1000000,
    maxCapital: 100000000,
  },
  {
    id: 'soutra',
    name: 'YAKO Soutra',
    description: 'Assurance temporaire décès avec options flexibles',
    icon: '🛡️',
    minCapital: 500000,
    maxCapital: 50000000,
  },
  {
    id: 'doihoo',
    name: 'Doihoo',
    description: 'Épargne retraite avec rente viagère',
    icon: '🌅',
    minCapital: 2000000,
    maxCapital: 200000000,
  },
  {
    id: 'cadence',
    name: 'Cadence Éducation',
    description: 'Plan d\'épargne études pour vos enfants',
    icon: '🎓',
    minCapital: 500000,
    maxCapital: 50000000,
  },
];

export default function Phase1Demande({ data, onNext }: Phase1DemandeProps) {
  const [selectedProduct, setSelectedProduct] = useState(data.product || '');
  const [showForm, setShowForm] = useState(!!data.identity);
  const [formData, setFormData] = useState(
    data.identity || {
      firstName: '',
      lastName: '',
      nni: '',
      dateOfBirth: '',
      phone: '',
      email: '',
      address: '',
    }
  );
  const [scanMode, setScanMode] = useState(false);

  const handleProductSelect = (productId: string) => {
    setSelectedProduct(productId);
    setShowForm(true);
  };

  const handleScanCNI = () => {
    setScanMode(true);
    setTimeout(() => {
      setFormData({
        firstName: 'Amadou',
        lastName: 'Traoré',
        nni: '2021234567890',
        dateOfBirth: '1985-06-15',
        phone: '+225 07 12 34 56 78',
        email: 'amadou.traore@email.ci',
        address: 'Abidjan, Cocody Riviera',
      });
      setScanMode(false);
    }, 2000);
  };

  const handleSubmit = () => {
    if (!selectedProduct || !formData.firstName || !formData.nni) {
      alert('Veuillez compléter tous les champs obligatoires');
      return;
    }

    onNext({
      product: selectedProduct,
      identity: formData,
      status: 'draft',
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
            Phase 1 — Demande
          </h1>
          <p className="opacity-90 mt-2">Choisissez votre produit et complétez votre identité</p>

          <div className="flex gap-2 mt-6">
            {[1, 2, 3, 4, 5].map((num) => (
              <div
                key={num}
                className={`h-1 flex-1 rounded-full ${
                  num === 1 ? 'bg-[#F7A400]' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {!showForm ? (
          <div>
            <h2 className="mb-6" style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
              Choisissez votre produit d'assurance
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {products.map((product) => (
                <button
                  key={product.id}
                  onClick={() => handleProductSelect(product.id)}
                  className={`text-left p-6 rounded-xl border-2 transition-all hover:shadow-lg ${
                    selectedProduct === product.id
                      ? 'border-[#076834] bg-[#076834]/5'
                      : 'border-gray-200 bg-white hover:border-[#076834]/30'
                  }`}
                  style={{ minHeight: '44px' }}
                >
                  <div className="text-4xl mb-3">{product.icon}</div>
                  <h3 className="mb-2" style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">{product.description}</p>
                  <div className="text-xs text-gray-500">
                    Capital: {(product.minCapital / 1000000).toFixed(1)}M - {(product.maxCapital / 1000000).toFixed(0)}M FCFA
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
                Informations d'identité
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-sm px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50"
              >
                ← Changer de produit
              </button>
            </div>

            {scanMode && (
              <div className="mb-6 p-6 bg-[#076834]/5 border-2 border-[#076834] rounded-xl text-center">
                <div className="text-5xl mb-3">📷</div>
                <p style={{ color: '#076834', fontWeight: 600 }}>
                  Scan de votre CNI en cours...
                </p>
                <div className="mt-4 flex justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#076834]"></div>
                </div>
              </div>
            )}

            <div className="mb-6 flex gap-3">
              <button
                onClick={handleScanCNI}
                className="flex-1 py-3 px-4 rounded-xl border-2 border-[#076834] text-[#076834] hover:bg-[#076834] hover:text-white transition-colors"
                style={{ fontWeight: 600, minHeight: '44px' }}
              >
                📷 Scanner CNI (OCR)
              </button>
              <button
                className="flex-1 py-3 px-4 rounded-xl border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                style={{ fontWeight: 600, minHeight: '44px' }}
              >
                ✍️ Saisie manuelle
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-2" style={{ fontWeight: 600, color: '#076834' }}>
                  Prénom *
                </label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#076834] focus:outline-none"
                  style={{ minHeight: '44px' }}
                />
              </div>

              <div>
                <label className="block text-sm mb-2" style={{ fontWeight: 600, color: '#076834' }}>
                  Nom *
                </label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#076834] focus:outline-none"
                  style={{ minHeight: '44px' }}
                />
              </div>

              <div>
                <label className="block text-sm mb-2" style={{ fontWeight: 600, color: '#076834' }}>
                  Numéro NNI *
                </label>
                <input
                  type="text"
                  value={formData.nni}
                  onChange={(e) => setFormData({ ...formData, nni: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#076834] focus:outline-none"
                  placeholder="2021234567890"
                  style={{ minHeight: '44px' }}
                />
              </div>

              <div>
                <label className="block text-sm mb-2" style={{ fontWeight: 600, color: '#076834' }}>
                  Date de naissance *
                </label>
                <input
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#076834] focus:outline-none"
                  style={{ minHeight: '44px' }}
                />
              </div>

              <div>
                <label className="block text-sm mb-2" style={{ fontWeight: 600, color: '#076834' }}>
                  Téléphone *
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#076834] focus:outline-none"
                  placeholder="+225 07 12 34 56 78"
                  style={{ minHeight: '44px' }}
                />
              </div>

              <div>
                <label className="block text-sm mb-2" style={{ fontWeight: 600, color: '#076834' }}>
                  Email *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#076834] focus:outline-none"
                  placeholder="votre.email@exemple.ci"
                  style={{ minHeight: '44px' }}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm mb-2" style={{ fontWeight: 600, color: '#076834' }}>
                  Adresse complète *
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#076834] focus:outline-none"
                  placeholder="Ville, Commune, Quartier"
                  style={{ minHeight: '44px' }}
                />
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <button
                onClick={handleSubmit}
                className="px-8 py-3 rounded-xl text-white transition-all hover:shadow-lg"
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
