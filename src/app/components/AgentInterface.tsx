import { useState } from 'react';
import QRCode from './agent/QRCode';
import LinkGenerator from './agent/LinkGenerator';
import SubscriptionsList from './agent/SubscriptionsList';
import ClientPortfolio from './agent/ClientPortfolio';

export default function AgentInterface() {
  const [activeTab, setActiveTab] = useState<'qr' | 'links' | 'subscriptions' | 'portfolio'>('qr');
  const [agentCode] = useState('AG' + Math.random().toString(36).substring(2, 8).toUpperCase());

  return (
    <div className="min-h-screen bg-[#FDF8F2]">
      <div className="bg-gradient-to-r from-[#F7A400] to-[#E09500] text-white p-6 shadow-lg">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center text-3xl">
                🎯
              </div>
              <div>
                <h1 style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}>
                  Dashboard Agent
                </h1>
                <p className="text-sm opacity-90">Code agent: {agentCode}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-sm opacity-90">Notifications</div>
                <div className="text-2xl" style={{ fontFamily: 'Sora', fontWeight: 700 }}>
                  3
                </div>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
                🔔
              </div>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto">
            {[
              { id: 'qr', label: 'QR Code', icon: '📱' },
              { id: 'links', label: 'Liens tokenisés', icon: '🔗' },
              { id: 'subscriptions', label: 'Souscriptions', icon: '📋' },
              { id: 'portfolio', label: 'Portefeuille', icon: '👥' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-white text-[#F7A400]'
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

      <div className="container mx-auto max-w-6xl px-4 py-8">
        {activeTab === 'qr' && <QRCode agentCode={agentCode} />}
        {activeTab === 'links' && <LinkGenerator agentCode={agentCode} />}
        {activeTab === 'subscriptions' && <SubscriptionsList agentCode={agentCode} />}
        {activeTab === 'portfolio' && <ClientPortfolio agentCode={agentCode} />}
      </div>
    </div>
  );
}
