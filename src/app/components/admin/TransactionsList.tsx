import { useState } from 'react';

interface Transaction {
  id: string;
  clientName: string;
  agentCode: string;
  product: string;
  status: 'draft' | 'pending_payment' | 'payment_confirmed' | 'finalized' | 'failed' | 'cancelled' | 'conflict';
  premium: number;
  capital: number;
  createdAt: string;
  lastUpdate: string;
  timeline: Array<{
    action: string;
    timestamp: string;
    actor: string;
    details?: string;
  }>;
}

export default function TransactionsList() {
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const transactions: Transaction[] = [
    {
      id: 'YAKO12345678',
      clientName: 'Amadou Traoré',
      agentCode: 'AG7B2F3C',
      product: 'YAKO Éternité',
      status: 'pending_payment',
      premium: 45000,
      capital: 5000000,
      createdAt: '2026-04-06T14:30:00',
      lastUpdate: '2026-04-06T15:45:00',
      timeline: [
        { action: 'Création', timestamp: '2026-04-06T14:30:00', actor: 'Client', details: 'Formulaire complété' },
        { action: 'Qualification', timestamp: '2026-04-06T14:45:00', actor: 'Système', details: 'Vérification ONECI OK' },
        { action: 'Proposition acceptée', timestamp: '2026-04-06T15:15:00', actor: 'Client' },
        { action: 'Signature électronique', timestamp: '2026-04-06T15:45:00', actor: 'Client', details: 'OTP vérifié' },
      ],
    },
    {
      id: 'YAKO23456789',
      clientName: 'Fatou Diallo',
      agentCode: 'AG7B2F3C',
      product: 'Cadence Éducation',
      status: 'finalized',
      premium: 25000,
      capital: 2000000,
      createdAt: '2026-04-05T10:15:00',
      lastUpdate: '2026-04-05T16:20:00',
      timeline: [
        { action: 'Création', timestamp: '2026-04-05T10:15:00', actor: 'Agent', details: 'QR Code scanné' },
        { action: 'Qualification', timestamp: '2026-04-05T10:30:00', actor: 'Système' },
        { action: 'Proposition acceptée', timestamp: '2026-04-05T11:00:00', actor: 'Client' },
        { action: 'Paiement confirmé', timestamp: '2026-04-05T11:30:00', actor: 'Wave', details: 'Wave Mobile' },
        { action: 'Finalisé', timestamp: '2026-04-05T16:20:00', actor: 'Admin', details: 'Contrat généré' },
      ],
    },
    {
      id: 'YAKO34567890',
      clientName: 'Kofi Mensah',
      agentCode: 'AG9C4D1A',
      product: 'YAKO Soutra',
      status: 'conflict',
      premium: 35000,
      capital: 3500000,
      createdAt: '2026-04-07T09:00:00',
      lastUpdate: '2026-04-07T09:30:00',
      timeline: [
        { action: 'Création', timestamp: '2026-04-07T09:00:00', actor: 'Client', details: 'Mode offline' },
        { action: 'Tentative de sync', timestamp: '2026-04-07T09:30:00', actor: 'Système', details: 'NNI dupliqué détecté' },
      ],
    },
    {
      id: 'YAKO45678901',
      clientName: 'Aïcha Koné',
      agentCode: 'AG2E5F8B',
      product: 'Doihoo',
      status: 'payment_confirmed',
      premium: 75000,
      capital: 10000000,
      createdAt: '2026-04-04T13:45:00',
      lastUpdate: '2026-04-04T14:50:00',
      timeline: [
        { action: 'Création', timestamp: '2026-04-04T13:45:00', actor: 'Client' },
        { action: 'Qualification', timestamp: '2026-04-04T14:00:00', actor: 'Système' },
        { action: 'Proposition acceptée', timestamp: '2026-04-04T14:20:00', actor: 'Client' },
        { action: 'Paiement confirmé', timestamp: '2026-04-04T14:50:00', actor: 'Orange Money' },
      ],
    },
  ];

  const getStatusBadge = (status: Transaction['status']) => {
    const styles = {
      draft: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Brouillon', icon: '📝' },
      pending_payment: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'En attente paiement', icon: '⏳' },
      payment_confirmed: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Paiement confirmé', icon: '💳' },
      finalized: { bg: 'bg-green-100', text: 'text-green-700', label: 'Finalisé', icon: '✅' },
      failed: { bg: 'bg-red-100', text: 'text-red-700', label: 'Échoué', icon: '❌' },
      cancelled: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Annulé', icon: '🚫' },
      conflict: { bg: 'bg-orange-100', text: 'text-orange-700', label: 'Conflit', icon: '⚠️' },
    };

    const style = styles[status];
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs ${style.bg} ${style.text}`} style={{ fontWeight: 600 }}>
        <span>{style.icon}</span>
        {style.label}
      </span>
    );
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('fr-FR').format(value);
  };

  const filteredTransactions = filterStatus === 'all'
    ? transactions
    : transactions.filter((t) => t.status === filterStatus);

  const handleAction = (transactionId: string, action: string) => {
    alert(`Action "${action}" executée sur ${transactionId}`);
  };

  if (selectedTransaction) {
    return (
      <div>
        <button
          onClick={() => setSelectedTransaction(null)}
          className="mb-6 px-4 py-2 rounded-lg border-2 border-gray-300 hover:bg-gray-50 transition-colors"
          style={{ fontWeight: 600 }}
        >
          ← Retour à la liste
        </button>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
                  Détails de la transaction
                </h2>
                {getStatusBadge(selectedTransaction.status)}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-[#FDF8F2] rounded-xl">
                  <div className="text-xs text-gray-600 mb-1">ID Transaction</div>
                  <code className="text-sm" style={{ fontWeight: 700, color: '#076834' }}>
                    {selectedTransaction.id}
                  </code>
                </div>

                <div className="p-4 bg-[#FDF8F2] rounded-xl">
                  <div className="text-xs text-gray-600 mb-1">Client</div>
                  <div style={{ fontWeight: 700, color: '#076834' }}>
                    {selectedTransaction.clientName}
                  </div>
                </div>

                <div className="p-4 bg-[#FDF8F2] rounded-xl">
                  <div className="text-xs text-gray-600 mb-1">Code Agent</div>
                  <code className="text-sm" style={{ fontWeight: 700 }}>
                    {selectedTransaction.agentCode}
                  </code>
                </div>

                <div className="p-4 bg-[#FDF8F2] rounded-xl">
                  <div className="text-xs text-gray-600 mb-1">Produit</div>
                  <div style={{ fontWeight: 600 }}>{selectedTransaction.product}</div>
                </div>

                <div className="p-4 bg-[#FDF8F2] rounded-xl">
                  <div className="text-xs text-gray-600 mb-1">Prime</div>
                  <div style={{ fontWeight: 700, color: '#F7A400' }}>
                    {formatCurrency(selectedTransaction.premium)} FCFA
                  </div>
                </div>

                <div className="p-4 bg-[#FDF8F2] rounded-xl">
                  <div className="text-xs text-gray-600 mb-1">Capital</div>
                  <div style={{ fontWeight: 700, color: '#076834' }}>
                    {formatCurrency(selectedTransaction.capital)} FCFA
                  </div>
                </div>

                <div className="p-4 bg-[#FDF8F2] rounded-xl">
                  <div className="text-xs text-gray-600 mb-1">Créé le</div>
                  <div className="text-sm" style={{ fontWeight: 600 }}>
                    {new Date(selectedTransaction.createdAt).toLocaleString('fr-FR')}
                  </div>
                </div>

                <div className="p-4 bg-[#FDF8F2] rounded-xl">
                  <div className="text-xs text-gray-600 mb-1">Dernière mise à jour</div>
                  <div className="text-sm" style={{ fontWeight: 600 }}>
                    {new Date(selectedTransaction.lastUpdate).toLocaleString('fr-FR')}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="mb-6" style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
                Timeline horodatée
              </h3>

              <div className="space-y-4">
                {selectedTransaction.timeline.map((event, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 rounded-full bg-[#076834]"></div>
                      {index < selectedTransaction.timeline.length - 1 && (
                        <div className="w-0.5 flex-1 bg-gray-300 my-1"></div>
                      )}
                    </div>

                    <div className="flex-1 pb-6">
                      <div className="flex items-center justify-between mb-1">
                        <span style={{ fontWeight: 700, color: '#076834' }}>{event.action}</span>
                        <span className="text-xs text-gray-500">
                          {new Date(event.timestamp).toLocaleString('fr-FR')}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        Par: <span style={{ fontWeight: 600 }}>{event.actor}</span>
                      </div>
                      {event.details && (
                        <div className="text-xs text-gray-500 mt-1">{event.details}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="mb-4" style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
                Actions
              </h3>

              <div className="space-y-3">
                {selectedTransaction.status === 'payment_confirmed' && (
                  <button
                    onClick={() => handleAction(selectedTransaction.id, 'Finaliser')}
                    className="w-full px-4 py-3 rounded-xl text-white transition-all hover:shadow-lg"
                    style={{
                      backgroundColor: '#076834',
                      fontWeight: 600,
                      minHeight: '44px',
                    }}
                  >
                    ✓ Finaliser
                  </button>
                )}

                {selectedTransaction.status === 'conflict' && (
                  <>
                    <button
                      onClick={() => handleAction(selectedTransaction.id, 'Fusion automatique')}
                      className="w-full px-4 py-3 rounded-xl text-white transition-all hover:shadow-lg"
                      style={{
                        backgroundColor: '#F7A400',
                        fontWeight: 600,
                        minHeight: '44px',
                      }}
                    >
                      🔄 Fusion automatique
                    </button>

                    <button
                      onClick={() => handleAction(selectedTransaction.id, 'Alerte agent')}
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#F7A400] text-[#F7A400] hover:bg-[#F7A400] hover:text-white transition-colors"
                      style={{ fontWeight: 600, minHeight: '44px' }}
                    >
                      ⚠️ Alerte agent
                    </button>
                  </>
                )}

                <button
                  onClick={() => handleAction(selectedTransaction.id, 'Corriger')}
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#076834] text-[#076834] hover:bg-[#076834] hover:text-white transition-colors"
                  style={{ fontWeight: 600, minHeight: '44px' }}
                >
                  ✏️ Corriger
                </button>

                <button
                  onClick={() => handleAction(selectedTransaction.id, 'Forcer resync')}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                  style={{ fontWeight: 600, minHeight: '44px' }}
                >
                  🔄 Forcer resync
                </button>

                <button
                  onClick={() => handleAction(selectedTransaction.id, 'Annuler')}
                  className="w-full px-4 py-3 rounded-xl border-2 border-red-300 text-red-700 hover:bg-red-50 transition-colors"
                  style={{ fontWeight: 600, minHeight: '44px' }}
                >
                  ✕ Annuler
                </button>
              </div>
            </div>

            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
              <h4 className="text-sm mb-2" style={{ fontWeight: 600, color: '#076834' }}>
                💡 Informations
              </h4>
              <p className="text-xs text-gray-700">
                Les actions effectuées sont enregistrées dans les logs d'audit avec horodatage et identification de l'administrateur.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {[
          { value: 'all', label: 'Toutes' },
          { value: 'pending_payment', label: 'En attente paiement' },
          { value: 'payment_confirmed', label: 'Paiement confirmé' },
          { value: 'conflict', label: 'Conflits' },
          { value: 'finalized', label: 'Finalisés' },
        ].map((filter) => (
          <button
            key={filter.value}
            onClick={() => setFilterStatus(filter.value)}
            className={`px-4 py-2 rounded-lg transition-all ${
              filterStatus === filter.value
                ? 'bg-[#076834] text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
            style={{ fontWeight: 600, minHeight: '44px' }}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs" style={{ fontWeight: 600, color: '#076834' }}>
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontWeight: 600, color: '#076834' }}>
                  Client
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontWeight: 600, color: '#076834' }}>
                  Agent
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontWeight: 600, color: '#076834' }}>
                  Produit
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontWeight: 600, color: '#076834' }}>
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontWeight: 600, color: '#076834' }}>
                  Prime
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontWeight: 600, color: '#076834' }}>
                  Dernière MAJ
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontWeight: 600, color: '#076834' }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <code className="text-xs bg-gray-100 px-2 py-1 rounded" style={{ fontWeight: 600 }}>
                      {transaction.id}
                    </code>
                  </td>
                  <td className="px-6 py-4">
                    <div style={{ fontWeight: 600 }}>{transaction.clientName}</div>
                  </td>
                  <td className="px-6 py-4">
                    <code className="text-xs">{transaction.agentCode}</code>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {transaction.product}
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(transaction.status)}
                  </td>
                  <td className="px-6 py-4 text-sm" style={{ fontWeight: 600, color: '#F7A400' }}>
                    {formatCurrency(transaction.premium)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {new Date(transaction.lastUpdate).toLocaleString('fr-FR')}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => setSelectedTransaction(transaction)}
                      className="text-sm text-[#076834] hover:underline"
                      style={{ fontWeight: 600 }}
                    >
                      Voir détails →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
