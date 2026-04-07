import { useState } from 'react';

interface OfflineSubscription {
  id: string;
  clientName: string;
  nni: string;
  product: string;
  agentCode: string;
  createdOffline: string;
  status: 'pending_sync' | 'syncing' | 'success' | 'conflict';
  conflictReason?: string;
}

export default function OfflineSync() {
  const [syncing, setSyncing] = useState(false);
  const [offlineSubscriptions, setOfflineSubscriptions] = useState<OfflineSubscription[]>([
    {
      id: 'OFF001',
      clientName: 'Mamadou Sow',
      nni: '2021234567891',
      product: 'YAKO Éternité',
      agentCode: 'AG7B2F3C',
      createdOffline: '2026-04-06T08:30:00',
      status: 'pending_sync',
    },
    {
      id: 'OFF002',
      clientName: 'Kofi Mensah',
      nni: '2021234567892',
      product: 'YAKO Soutra',
      agentCode: 'AG9C4D1A',
      createdOffline: '2026-04-07T09:00:00',
      status: 'conflict',
      conflictReason: 'NNI existe déjà dans la base de données',
    },
    {
      id: 'OFF003',
      clientName: 'Awa Diop',
      nni: '2021234567893',
      product: 'Cadence Éducation',
      agentCode: 'AG2E5F8B',
      createdOffline: '2026-04-05T16:45:00',
      status: 'success',
    },
  ]);

  const handleSyncAll = () => {
    setSyncing(true);

    setTimeout(() => {
      setOfflineSubscriptions((prev) =>
        prev.map((sub) => {
          if (sub.status === 'pending_sync') {
            return { ...sub, status: 'syncing' };
          }
          return sub;
        })
      );
    }, 500);

    setTimeout(() => {
      setOfflineSubscriptions((prev) =>
        prev.map((sub) => {
          if (sub.status === 'syncing') {
            return { ...sub, status: 'success' };
          }
          return sub;
        })
      );
      setSyncing(false);
    }, 3000);
  };

  const handleSyncOne = (id: string) => {
    setOfflineSubscriptions((prev) =>
      prev.map((sub) => {
        if (sub.id === id) {
          return { ...sub, status: 'syncing' };
        }
        return sub;
      })
    );

    setTimeout(() => {
      setOfflineSubscriptions((prev) =>
        prev.map((sub) => {
          if (sub.id === id) {
            return { ...sub, status: 'success' };
          }
          return sub;
        })
      );
    }, 2000);
  };

  const handleResolveConflict = (id: string, action: 'merge' | 'alert') => {
    if (action === 'merge') {
      setOfflineSubscriptions((prev) =>
        prev.map((sub) => {
          if (sub.id === id) {
            return { ...sub, status: 'syncing' };
          }
          return sub;
        })
      );

      setTimeout(() => {
        setOfflineSubscriptions((prev) =>
          prev.map((sub) => {
            if (sub.id === id) {
              return { ...sub, status: 'success', conflictReason: undefined };
            }
            return sub;
          })
        );
      }, 2000);
    } else {
      alert(`Alerte envoyée à l'agent ${offlineSubscriptions.find((s) => s.id === id)?.agentCode}`);
    }
  };

  const getStatusBadge = (status: OfflineSubscription['status']) => {
    const styles = {
      pending_sync: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'En attente', icon: '⏳' },
      syncing: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Synchronisation...', icon: '🔄' },
      success: { bg: 'bg-green-100', text: 'text-green-700', label: 'Synchronisé', icon: '✅' },
      conflict: { bg: 'bg-red-100', text: 'text-red-700', label: 'Conflit', icon: '⚠️' },
    };

    const style = styles[status];
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs ${style.bg} ${style.text}`} style={{ fontWeight: 600 }}>
        <span>{style.icon}</span>
        {style.label}
      </span>
    );
  };

  const pendingCount = offlineSubscriptions.filter((s) => s.status === 'pending_sync').length;
  const conflictCount = offlineSubscriptions.filter((s) => s.status === 'conflict').length;
  const successCount = offlineSubscriptions.filter((s) => s.status === 'success').length;

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-yellow-500">
          <div className="text-sm text-gray-600 mb-1">En attente de sync</div>
          <div style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: '2.5rem', color: '#F7A400' }}>
            {pendingCount}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
          <div className="text-sm text-gray-600 mb-1">Conflits</div>
          <div style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: '2.5rem', color: '#d4183d' }}>
            {conflictCount}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
          <div className="text-sm text-gray-600 mb-1">Synchronisés</div>
          <div style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: '2.5rem', color: '#076834' }}>
            {successCount}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
            Souscriptions hors ligne
          </h2>
          <button
            onClick={handleSyncAll}
            disabled={syncing || pendingCount === 0}
            className="px-6 py-3 rounded-xl text-white transition-all hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              backgroundColor: '#076834',
              fontWeight: 600,
              minHeight: '44px',
            }}
          >
            {syncing ? '🔄 Synchronisation...' : '🔄 Synchroniser tout'}
          </button>
        </div>

        <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-xl mb-6">
          <div className="flex items-start gap-3">
            <div className="text-2xl">💡</div>
            <div className="text-sm">
              <p style={{ fontWeight: 600, color: '#076834' }}>
                Comment fonctionne la synchronisation ?
              </p>
              <ul className="text-gray-700 mt-2 space-y-1">
                <li>• Les données créées hors ligne sont stockées localement</li>
                <li>• À la reconnexion, la sync est automatique</li>
                <li>• En cas de NNI identique: fusion automatique</li>
                <li>• Sinon: alerte agent/admin pour résolution manuelle</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {offlineSubscriptions.map((subscription) => (
            <div
              key={subscription.id}
              className={`p-6 rounded-xl border-2 transition-all ${
                subscription.status === 'conflict'
                  ? 'border-red-300 bg-red-50'
                  : subscription.status === 'success'
                  ? 'border-green-300 bg-green-50'
                  : 'border-gray-200 bg-white'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
                      {subscription.clientName}
                    </h3>
                    {getStatusBadge(subscription.status)}
                  </div>

                  <div className="grid md:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">🆔</span>
                      <span>
                        NNI: <code className="bg-gray-100 px-2 py-1 rounded text-xs">{subscription.nni}</code>
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">📦</span>
                      <span>{subscription.product}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">👤</span>
                      <span>
                        Agent: <code className="text-xs">{subscription.agentCode}</code>
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">🕐</span>
                      <span>{new Date(subscription.createdOffline).toLocaleString('fr-FR')}</span>
                    </div>
                  </div>
                </div>

                <div className="text-xs text-gray-500">
                  {subscription.id}
                </div>
              </div>

              {subscription.conflictReason && (
                <div className="mb-4 p-3 bg-red-100 border border-red-300 rounded-lg">
                  <div className="flex items-start gap-2">
                    <span className="text-red-600">⚠️</span>
                    <div className="flex-1">
                      <p className="text-sm" style={{ fontWeight: 600, color: '#d4183d' }}>
                        Conflit détecté
                      </p>
                      <p className="text-xs text-red-700 mt-1">{subscription.conflictReason}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                {subscription.status === 'pending_sync' && (
                  <button
                    onClick={() => handleSyncOne(subscription.id)}
                    className="px-4 py-2 rounded-lg text-white transition-all hover:shadow-md"
                    style={{
                      backgroundColor: '#076834',
                      fontWeight: 600,
                      minHeight: '44px',
                    }}
                  >
                    🔄 Synchroniser
                  </button>
                )}

                {subscription.status === 'conflict' && (
                  <>
                    <button
                      onClick={() => handleResolveConflict(subscription.id, 'merge')}
                      className="px-4 py-2 rounded-lg text-white transition-all hover:shadow-md"
                      style={{
                        backgroundColor: '#F7A400',
                        fontWeight: 600,
                        minHeight: '44px',
                      }}
                    >
                      🔄 Fusion automatique
                    </button>

                    <button
                      onClick={() => handleResolveConflict(subscription.id, 'alert')}
                      className="px-4 py-2 rounded-lg border-2 border-[#F7A400] text-[#F7A400] hover:bg-[#F7A400] hover:text-white transition-colors"
                      style={{ fontWeight: 600, minHeight: '44px' }}
                    >
                      ⚠️ Alerte agent
                    </button>
                  </>
                )}

                {subscription.status === 'syncing' && (
                  <div className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-700"></div>
                    <span className="text-sm" style={{ fontWeight: 600 }}>
                      Synchronisation en cours...
                    </span>
                  </div>
                )}

                {subscription.status === 'success' && (
                  <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg">
                    <span>✅</span>
                    <span className="text-sm" style={{ fontWeight: 600 }}>
                      Synchronisé avec succès
                    </span>
                  </div>
                )}

                <button
                  className="px-4 py-2 rounded-lg border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                  style={{ fontWeight: 600, minHeight: '44px' }}
                >
                  📄 Voir détails
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="mb-4" style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
          États de transaction
        </h3>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 bg-[#FDF8F2] rounded-xl">
            <h4 className="text-sm mb-3" style={{ fontWeight: 600, color: '#076834' }}>
              Flux normal
            </h4>
            <div className="flex items-center gap-2 text-xs">
              <span className="px-2 py-1 bg-gray-200 rounded">draft</span>
              <span>→</span>
              <span className="px-2 py-1 bg-yellow-200 rounded">pending_payment</span>
              <span>→</span>
              <span className="px-2 py-1 bg-blue-200 rounded">payment_confirmed</span>
              <span>→</span>
              <span className="px-2 py-1 bg-green-200 rounded">finalized</span>
            </div>
          </div>

          <div className="p-4 bg-[#FDF8F2] rounded-xl">
            <h4 className="text-sm mb-3" style={{ fontWeight: 600, color: '#076834' }}>
              États alternatifs
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 bg-red-200 rounded">failed</span>
                <span className="text-gray-600">Paiement échoué</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 bg-gray-200 rounded">cancelled</span>
                <span className="text-gray-600">Annulé par admin</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 bg-orange-200 rounded">conflict</span>
                <span className="text-gray-600">Conflit de synchronisation</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
