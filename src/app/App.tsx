import { useState } from 'react';
import ClientInterface from './components/ClientInterface';
import AgentInterface from './components/AgentInterface';
import AdminInterface from './components/AdminInterface';

export default function App() {
  const [currentInterface, setCurrentInterface] = useState<'select' | 'client' | 'agent' | 'admin'>('select');

  if (currentInterface === 'select') {
    return (
      <div className="min-h-screen bg-[#FDF8F2] flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12">
            <div className="mb-6">
              <div className="text-6xl mb-4">🛡️</div>
              <h1 className="mb-2" style={{ fontFamily: 'Sora', fontWeight: 800, fontSize: 'clamp(2rem, 5vw, 3rem)', color: '#076834' }}>
                YAKO Africa
              </h1>
              <p className="text-lg" style={{ color: '#F7A400', fontWeight: 600 }}>
                Assurances Vie × AssuRStable
              </p>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Prototype de souscription digitalisé pour l'assurance vie en Afrique
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <button
              onClick={() => setCurrentInterface('client')}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border-2 border-transparent hover:border-[#076834]"
            >
              <div className="text-5xl mb-4">👤</div>
              <h2 className="mb-2" style={{ fontFamily: 'Sora', fontWeight: 700, color: '#076834' }}>
                Interface Client
              </h2>
              <p className="text-sm text-gray-600">
                Parcours de souscription en 5 phases avec mode offline
              </p>
            </button>

            <button
              onClick={() => setCurrentInterface('agent')}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border-2 border-transparent hover:border-[#F7A400]"
            >
              <div className="text-5xl mb-4">🎯</div>
              <h2 className="mb-2" style={{ fontFamily: 'Sora', fontWeight: 700, color: '#F7A400' }}>
                Interface Agent
              </h2>
              <p className="text-sm text-gray-600">
                Dashboard avec QR codes et suivi des souscriptions
              </p>
            </button>

            <button
              onClick={() => setCurrentInterface('admin')}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border-2 border-transparent hover:border-[#076834]"
            >
              <div className="text-5xl mb-4">⚙️</div>
              <h2 className="mb-2" style={{ fontFamily: 'Sora', fontWeight: 700, color: '#076834' }}>
                Console Admin
              </h2>
              <p className="text-sm text-gray-600">
                Gestion des transactions et logs d'audit
              </p>
            </button>
          </div>

          <div className="mt-12 p-6 bg-white rounded-xl shadow-md">
            <h3 className="mb-4" style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
              Caractéristiques du prototype
            </h3>
            <ul className="grid md:grid-cols-2 gap-3 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-[#F7A400]">✓</span>
                <span>Charte AssuRStable × YAKO (Vert Forêt, Or Akan, Beige Terre)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#F7A400]">✓</span>
                <span>5 phases de souscription complètes</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#F7A400]">✓</span>
                <span>Mode offline avec synchronisation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#F7A400]">✓</span>
                <span>OTP et authentification biométrique</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#F7A400]">✓</span>
                <span>Paiement Mobile Money (Wave, Orange, MTN, Moov)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#F7A400]">✓</span>
                <span>Génération QR codes pour agents</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="fixed top-4 left-4 z-50">
        <button
          onClick={() => setCurrentInterface('select')}
          className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-lg hover:shadow-xl transition-all"
          style={{ color: '#076834', fontWeight: 600 }}
        >
          ← Retour au menu
        </button>
      </div>

      {currentInterface === 'client' && <ClientInterface />}
      {currentInterface === 'agent' && <AgentInterface />}
      {currentInterface === 'admin' && <AdminInterface />}
    </div>
  );
}
