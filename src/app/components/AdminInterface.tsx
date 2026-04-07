import { useState } from 'react';
import TransactionsList from './admin/TransactionsList';
import AuditLogs from './admin/AuditLogs';
import OfflineSync from './admin/OfflineSync';

export default function AdminInterface() {
  const [activeTab, setActiveTab] = useState<'transactions' | 'logs' | 'sync'>('transactions');

  return (
    <div className="min-h-screen bg-[#FDF8F2]">
      <div className="bg-gradient-to-r from-[#076834] to-[#054d26] text-white p-6 shadow-lg">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center text-3xl">
                ⚙️
              </div>
              <div>
                <h1 style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}>
                  Console Admin
                </h1>
                <p className="text-sm opacity-90">Gestion et supervision des transactions</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-xs opacity-90">Souscriptions en attente</div>
                <div className="text-2xl" style={{ fontFamily: 'Sora', fontWeight: 700 }}>
                  8
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs opacity-90">Conflits à résoudre</div>
                <div className="text-2xl" style={{ fontFamily: 'Sora', fontWeight: 700, color: '#F7A400' }}>
                  2
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto">
            {[
              { id: 'transactions', label: 'Transactions', icon: '📊' },
              { id: 'logs', label: 'Logs d\'audit', icon: '📜' },
              { id: 'sync', label: 'Synchronisation', icon: '🔄' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-white text-[#076834]'
                    : 'bg-white/20 hover:bg-white/30'
                }`}
                style={{ fontWeight: 600, minHeight: '44px' }}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-8">
        {activeTab === 'transactions' && <TransactionsList />}
        {activeTab === 'logs' && <AuditLogs />}
        {activeTab === 'sync' && <OfflineSync />}
      </div>
    </div>
  );
}
