import { useState } from 'react';

interface AuditLog {
  id: string;
  timestamp: string;
  action: string;
  actor: string;
  actorType: 'client' | 'agent' | 'admin' | 'system';
  transactionId?: string;
  details: string;
  ipAddress?: string;
  changes?: Array<{
    field: string;
    oldValue: string;
    newValue: string;
  }>;
}

export default function AuditLogs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterActor, setFilterActor] = useState('all');

  const logs: AuditLog[] = [
    {
      id: 'LOG001',
      timestamp: '2026-04-07T10:15:23',
      action: 'Transaction finalisée',
      actor: 'admin@yako.africa',
      actorType: 'admin',
      transactionId: 'YAKO23456789',
      details: 'Contrat généré et envoyé par email',
      ipAddress: '196.24.45.123',
    },
    {
      id: 'LOG002',
      timestamp: '2026-04-07T09:45:12',
      action: 'Tentative de synchronisation',
      actor: 'System',
      actorType: 'system',
      transactionId: 'YAKO34567890',
      details: 'Conflit détecté: NNI dupliqué',
      ipAddress: 'N/A',
    },
    {
      id: 'LOG003',
      timestamp: '2026-04-06T15:45:00',
      action: 'Signature électronique',
      actor: 'Amadou Traoré',
      actorType: 'client',
      transactionId: 'YAKO12345678',
      details: 'OTP vérifié avec succès',
      ipAddress: '41.203.45.67',
    },
    {
      id: 'LOG004',
      timestamp: '2026-04-06T14:30:00',
      action: 'Création de souscription',
      actor: 'AG7B2F3C',
      actorType: 'agent',
      transactionId: 'YAKO12345678',
      details: 'QR Code scanné par client',
      ipAddress: '196.24.45.100',
    },
    {
      id: 'LOG005',
      timestamp: '2026-04-05T16:20:00',
      action: 'Transaction finalisée',
      actor: 'admin@yako.africa',
      actorType: 'admin',
      transactionId: 'YAKO23456789',
      details: 'Finalisation après paiement Wave confirmé',
      ipAddress: '196.24.45.123',
      changes: [
        { field: 'status', oldValue: 'payment_confirmed', newValue: 'finalized' },
        { field: 'contractGenerated', oldValue: 'false', newValue: 'true' },
      ],
    },
    {
      id: 'LOG006',
      timestamp: '2026-04-05T11:30:00',
      action: 'Paiement confirmé',
      actor: 'Wave Payment Gateway',
      actorType: 'system',
      transactionId: 'YAKO23456789',
      details: 'Paiement de 25000 FCFA via Wave Mobile',
      ipAddress: 'N/A',
    },
  ];

  const getActorBadge = (actorType: AuditLog['actorType']) => {
    const styles = {
      client: { bg: 'bg-blue-100', text: 'text-blue-700', icon: '👤' },
      agent: { bg: 'bg-purple-100', text: 'text-purple-700', icon: '🎯' },
      admin: { bg: 'bg-green-100', text: 'text-green-700', icon: '⚙️' },
      system: { bg: 'bg-gray-100', text: 'text-gray-700', icon: '🤖' },
    };

    const style = styles[actorType];
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs ${style.bg} ${style.text}`} style={{ fontWeight: 600 }}>
        <span>{style.icon}</span>
        {actorType.charAt(0).toUpperCase() + actorType.slice(1)}
      </span>
    );
  };

  const exportToCSV = () => {
    const csvContent = [
      ['ID', 'Timestamp', 'Action', 'Actor', 'Actor Type', 'Transaction ID', 'Details', 'IP Address'].join(','),
      ...logs.map((log) =>
        [
          log.id,
          log.timestamp,
          log.action,
          log.actor,
          log.actorType,
          log.transactionId || 'N/A',
          `"${log.details}"`,
          log.ipAddress || 'N/A',
        ].join(',')
      ),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `audit_logs_${new Date().toISOString()}.csv`;
    link.click();
  };

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.actor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.transactionId?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter = filterActor === 'all' || log.actorType === filterActor;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2 style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
            Logs d'audit ({logs.length})
          </h2>
          <button
            onClick={exportToCSV}
            className="px-6 py-3 rounded-xl border-2 border-[#076834] text-[#076834] hover:bg-[#076834] hover:text-white transition-colors"
            style={{ fontWeight: 600, minHeight: '44px' }}
          >
            📥 Export CSV
          </button>
        </div>

        <div className="flex flex-wrap gap-4">
          <input
            type="text"
            placeholder="Rechercher dans les logs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 min-w-[200px] px-4 py-2 border border-gray-300 rounded-lg focus:border-[#076834] focus:outline-none"
            style={{ minHeight: '44px' }}
          />

          <select
            value={filterActor}
            onChange={(e) => setFilterActor(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:border-[#076834] focus:outline-none"
            style={{ minHeight: '44px', fontWeight: 600 }}
          >
            <option value="all">Tous les acteurs</option>
            <option value="client">Clients</option>
            <option value="agent">Agents</option>
            <option value="admin">Admins</option>
            <option value="system">Système</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {filteredLogs.map((log) => (
          <div key={log.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
                    {log.action}
                  </h3>
                  {getActorBadge(log.actorType)}
                </div>

                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">🕐</span>
                    <span>{new Date(log.timestamp).toLocaleString('fr-FR')}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">👤</span>
                    <span style={{ fontWeight: 600 }}>{log.actor}</span>
                  </div>

                  {log.transactionId && (
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">🔗</span>
                      <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                        {log.transactionId}
                      </code>
                    </div>
                  )}

                  {log.ipAddress && log.ipAddress !== 'N/A' && (
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">🌐</span>
                      <code className="text-xs">{log.ipAddress}</code>
                    </div>
                  )}
                </div>
              </div>

              <div className="text-xs text-gray-500">
                ID: {log.id}
              </div>
            </div>

            <div className="p-3 bg-[#FDF8F2] rounded-lg">
              <p className="text-sm text-gray-700">{log.details}</p>
            </div>

            {log.changes && log.changes.length > 0 && (
              <div className="mt-4 p-3 bg-blue-50 border-2 border-blue-200 rounded-lg">
                <h4 className="text-xs mb-2" style={{ fontWeight: 600, color: '#076834' }}>
                  Modifications:
                </h4>
                <div className="space-y-2">
                  {log.changes.map((change, index) => (
                    <div key={index} className="text-xs">
                      <span className="text-gray-600">{change.field}:</span>{' '}
                      <span className="line-through text-red-600">{change.oldValue}</span>{' '}
                      → <span className="text-green-600" style={{ fontWeight: 600 }}>{change.newValue}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredLogs.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <div className="text-5xl mb-4">🔍</div>
          <p className="text-gray-600">Aucun log trouvé pour cette recherche</p>
        </div>
      )}
    </div>
  );
}
