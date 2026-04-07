interface ClientPortfolioProps {
  agentCode: string;
}

interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  activeContracts: number;
  totalPremium: number;
  totalCapital: number;
  lastContact: string;
  status: 'active' | 'pending' | 'inactive';
}

export default function ClientPortfolio({ agentCode }: ClientPortfolioProps) {
  const clients: Client[] = [
    {
      id: 'CL001',
      name: 'Amadou Traoré',
      phone: '+225 07 12 34 56 78',
      email: 'amadou.traore@email.ci',
      activeContracts: 2,
      totalPremium: 90000,
      totalCapital: 10000000,
      lastContact: '2026-04-06T15:45:00',
      status: 'active',
    },
    {
      id: 'CL002',
      name: 'Fatou Diallo',
      phone: '+225 07 23 45 67 89',
      email: 'fatou.diallo@email.ci',
      activeContracts: 1,
      totalPremium: 25000,
      totalCapital: 2000000,
      lastContact: '2026-04-05T16:20:00',
      status: 'active',
    },
    {
      id: 'CL003',
      name: 'Kofi Mensah',
      phone: '+225 07 34 56 78 90',
      email: 'kofi.mensah@email.ci',
      activeContracts: 0,
      totalPremium: 0,
      totalCapital: 0,
      lastContact: '2026-04-07T09:30:00',
      status: 'pending',
    },
    {
      id: 'CL004',
      name: 'Aïcha Koné',
      phone: '+225 07 45 67 89 01',
      email: 'aicha.kone@email.ci',
      activeContracts: 3,
      totalPremium: 150000,
      totalCapital: 15000000,
      lastContact: '2026-04-04T14:50:00',
      status: 'active',
    },
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('fr-FR').format(value);
  };

  const getStatusBadge = (status: Client['status']) => {
    const styles = {
      active: { bg: 'bg-green-100', text: 'text-green-700', label: 'Actif', icon: '✅' },
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'En attente', icon: '⏳' },
      inactive: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Inactif', icon: '💤' },
    };

    const style = styles[status];
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs ${style.bg} ${style.text}`} style={{ fontWeight: 600 }}>
        <span>{style.icon}</span>
        {style.label}
      </span>
    );
  };

  const totalClients = clients.length;
  const activeClients = clients.filter((c) => c.status === 'active').length;
  const totalPortfolioPremium = clients.reduce((sum, c) => sum + c.totalPremium, 0);
  const totalPortfolioCapital = clients.reduce((sum, c) => sum + c.totalCapital, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-[#076834] to-[#054d26] text-white rounded-xl shadow-lg p-6">
          <div className="text-sm opacity-90 mb-1">Clients totaux</div>
          <div style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: '2.5rem' }}>
            {totalClients}
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#F7A400] to-[#E09500] text-white rounded-xl shadow-lg p-6">
          <div className="text-sm opacity-90 mb-1">Clients actifs</div>
          <div style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: '2.5rem' }}>
            {activeClients}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-[#F7A400]">
          <div className="text-sm text-gray-600 mb-1">Primes mensuelles</div>
          <div style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: '1.25rem', color: '#F7A400' }}>
            {formatCurrency(totalPortfolioPremium)}
          </div>
          <div className="text-xs text-gray-500 mt-1">FCFA</div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-[#076834]">
          <div className="text-sm text-gray-600 mb-1">Capital total</div>
          <div style={{ fontFamily: 'Sora', fontWeight: 700, fontSize: '1.25rem', color: '#076834' }}>
            {formatCurrency(totalPortfolioCapital)}
          </div>
          <div className="text-xs text-gray-500 mt-1">FCFA</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h3 style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
            Mon portefeuille clients
          </h3>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Rechercher un client..."
              className="px-4 py-2 border border-gray-300 rounded-lg focus:border-[#076834] focus:outline-none"
              style={{ minHeight: '44px' }}
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-gray-200">
          {clients.map((client) => (
            <div key={client.id} className="bg-white p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#076834] to-[#054d26] rounded-full flex items-center justify-center text-white text-xl" style={{ fontWeight: 700 }}>
                    {client.name.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: '#076834' }}>{client.name}</div>
                    <div className="text-xs text-gray-500">{client.id}</div>
                  </div>
                </div>
                {getStatusBadge(client.status)}
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-gray-500">📱</span>
                  <span>{client.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-gray-500">📧</span>
                  <span className="truncate">{client.email}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 bg-[#FDF8F2] rounded-lg">
                  <div className="text-xs text-gray-600 mb-1">Contrats actifs</div>
                  <div style={{ fontWeight: 700, color: '#076834', fontSize: '1.25rem' }}>
                    {client.activeContracts}
                  </div>
                </div>

                <div className="p-3 bg-[#FDF8F2] rounded-lg">
                  <div className="text-xs text-gray-600 mb-1">Prime mensuelle</div>
                  <div style={{ fontWeight: 700, color: '#F7A400', fontSize: '1rem' }}>
                    {formatCurrency(client.totalPremium)}
                  </div>
                </div>
              </div>

              <div className="p-3 bg-gray-50 rounded-lg mb-4">
                <div className="text-xs text-gray-600 mb-1">Capital total assuré</div>
                <div style={{ fontWeight: 700, color: '#076834' }}>
                  {formatCurrency(client.totalCapital)} FCFA
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                <span>Dernier contact</span>
                <span style={{ fontWeight: 600 }}>
                  {new Date(client.lastContact).toLocaleDateString('fr-FR')}
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  className="flex-1 px-4 py-2 rounded-lg border-2 border-[#076834] text-[#076834] hover:bg-[#076834] hover:text-white transition-colors text-sm"
                  style={{ fontWeight: 600, minHeight: '44px' }}
                >
                  📞 Contacter
                </button>
                <button
                  className="flex-1 px-4 py-2 rounded-lg border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors text-sm"
                  style={{ fontWeight: 600, minHeight: '44px' }}
                >
                  📄 Voir contrats
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
