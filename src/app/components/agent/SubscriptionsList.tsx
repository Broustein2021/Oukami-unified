interface SubscriptionsListProps {
  agentCode: string;
}

interface Subscription {
  id: string;
  clientName: string;
  product: string;
  status: 'draft' | 'pending_payment' | 'payment_confirmed' | 'finalized' | 'failed' | 'cancelled';
  premium: number;
  capital: number;
  createdAt: string;
  lastUpdate: string;
}

export default function SubscriptionsList({ agentCode }: SubscriptionsListProps) {
  const subscriptions: Subscription[] = [
    {
      id: 'YAKO12345678',
      clientName: 'Amadou Traoré',
      product: 'YAKO Éternité',
      status: 'pending_payment',
      premium: 45000,
      capital: 5000000,
      createdAt: '2026-04-06T14:30:00',
      lastUpdate: '2026-04-06T15:45:00',
    },
    {
      id: 'YAKO23456789',
      clientName: 'Fatou Diallo',
      product: 'Cadence Éducation',
      status: 'finalized',
      premium: 25000,
      capital: 2000000,
      createdAt: '2026-04-05T10:15:00',
      lastUpdate: '2026-04-05T16:20:00',
    },
    {
      id: 'YAKO34567890',
      clientName: 'Kofi Mensah',
      product: 'YAKO Soutra',
      status: 'draft',
      premium: 35000,
      capital: 3500000,
      createdAt: '2026-04-07T09:00:00',
      lastUpdate: '2026-04-07T09:30:00',
    },
    {
      id: 'YAKO45678901',
      clientName: 'Aïcha Koné',
      product: 'Doihoo',
      status: 'payment_confirmed',
      premium: 75000,
      capital: 10000000,
      createdAt: '2026-04-04T13:45:00',
      lastUpdate: '2026-04-04T14:50:00',
    },
  ];

  const getStatusBadge = (status: Subscription['status']) => {
    const styles = {
      draft: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Brouillon', icon: '📝' },
      pending_payment: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'En attente', icon: '⏳' },
      payment_confirmed: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Paiement confirmé', icon: '💳' },
      finalized: { bg: 'bg-green-100', text: 'text-green-700', label: 'Finalisé', icon: '✅' },
      failed: { bg: 'bg-red-100', text: 'text-red-700', label: 'Échoué', icon: '❌' },
      cancelled: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Annulé', icon: '🚫' },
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

  const filterByStatus = (status: string) => {
    return subscriptions.filter((s) => s.status === status).length;
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow p-4 border-l-4 border-yellow-500">
          <div className="text-sm text-gray-600 mb-1">En attente</div>
          <div style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: '2rem', color: '#F7A400' }}>
            {filterByStatus('pending_payment')}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-4 border-l-4 border-blue-500">
          <div className="text-sm text-gray-600 mb-1">Confirmés</div>
          <div style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: '2rem', color: '#0066CC' }}>
            {filterByStatus('payment_confirmed')}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-4 border-l-4 border-green-500">
          <div className="text-sm text-gray-600 mb-1">Finalisés</div>
          <div style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: '2rem', color: '#076834' }}>
            {filterByStatus('finalized')}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-4 border-l-4 border-gray-500">
          <div className="text-sm text-gray-600 mb-1">Brouillons</div>
          <div style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: '2rem', color: '#6B7280' }}>
            {filterByStatus('draft')}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h3 style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
            Toutes les souscriptions ({subscriptions.length})
          </h3>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Rechercher..."
              className="px-4 py-2 border border-gray-300 rounded-lg focus:border-[#076834] focus:outline-none"
              style={{ minHeight: '44px' }}
            />
          </div>
        </div>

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
                  Produit
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontWeight: 600, color: '#076834' }}>
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontWeight: 600, color: '#076834' }}>
                  Prime
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontWeight: 600, color: '#076834' }}>
                  Capital
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontWeight: 600, color: '#076834' }}>
                  Dernière mise à jour
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontWeight: 600, color: '#076834' }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {subscriptions.map((subscription) => (
                <tr key={subscription.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <code className="text-xs bg-gray-100 px-2 py-1 rounded" style={{ fontWeight: 600 }}>
                      {subscription.id}
                    </code>
                  </td>
                  <td className="px-6 py-4">
                    <div style={{ fontWeight: 600 }}>{subscription.clientName}</div>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {subscription.product}
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(subscription.status)}
                  </td>
                  <td className="px-6 py-4 text-sm" style={{ fontWeight: 600, color: '#F7A400' }}>
                    {formatCurrency(subscription.premium)} FCFA
                  </td>
                  <td className="px-6 py-4 text-sm" style={{ fontWeight: 600, color: '#076834' }}>
                    {formatCurrency(subscription.capital)} FCFA
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {new Date(subscription.lastUpdate).toLocaleString('fr-FR')}
                  </td>
                  <td className="px-6 py-4">
                    <button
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
