import { useState } from 'react';

interface LinkGeneratorProps {
  agentCode: string;
}

interface GeneratedLink {
  id: string;
  url: string;
  token: string;
  createdAt: string;
  expiresAt: string;
  status: 'active' | 'opened' | 'in_progress' | 'completed' | 'abandoned' | 'expired';
  clicks: number;
}

export default function LinkGenerator({ agentCode }: LinkGeneratorProps) {
  const [links, setLinks] = useState<GeneratedLink[]>([
    {
      id: 'L001',
      url: 'https://yako.africa/s/abc123def456',
      token: 'TK' + Date.now().toString(36).toUpperCase(),
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      status: 'in_progress',
      clicks: 3,
    },
    {
      id: 'L002',
      url: 'https://yako.africa/s/xyz789ghi012',
      token: 'TK' + (Date.now() - 1000).toString(36).toUpperCase(),
      createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
      expiresAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      status: 'expired',
      clicks: 1,
    },
    {
      id: 'L003',
      url: 'https://yako.africa/s/mno345pqr678',
      token: 'TK' + (Date.now() - 2000).toString(36).toUpperCase(),
      createdAt: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(),
      expiresAt: new Date(Date.now() - 25 * 60 * 60 * 1000).toISOString(),
      status: 'completed',
      clicks: 5,
    },
  ]);

  const generateLink = () => {
    const token = 'TK' + Date.now().toString(36).toUpperCase();
    const randomId = Math.random().toString(36).substring(2, 14);

    const newLink: GeneratedLink = {
      id: 'L' + String(links.length + 1).padStart(3, '0'),
      url: `https://yako.africa/s/${randomId}`,
      token,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
      status: 'active',
      clicks: 0,
    };

    setLinks([newLink, ...links]);
  };

  const copyToClipboard = (url: string) => {
    navigator.clipboard.writeText(url);
    alert('Lien copié dans le presse-papiers !');
  };

  const getStatusBadge = (status: GeneratedLink['status']) => {
    const styles = {
      active: { bg: 'bg-green-100', text: 'text-green-700', label: 'Actif' },
      opened: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Ouvert' },
      in_progress: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'En cours' },
      completed: { bg: 'bg-green-100', text: 'text-green-700', label: 'Complété' },
      abandoned: { bg: 'bg-red-100', text: 'text-red-700', label: 'Abandonné' },
      expired: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Expiré' },
    };

    const style = styles[status];
    return (
      <span className={`px-3 py-1 rounded-full text-xs ${style.bg} ${style.text}`} style={{ fontWeight: 600 }}>
        {style.label}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
            Générateur de liens tokenisés
          </h2>
          <button
            onClick={generateLink}
            className="px-6 py-3 rounded-xl text-white transition-all hover:shadow-lg"
            style={{
              backgroundColor: '#F7A400',
              fontWeight: 600,
              minHeight: '44px',
            }}
          >
            + Générer un lien
          </button>
        </div>

        <div className="p-4 bg-[#FDF8F2] rounded-xl border-2 border-[#F7A400]/30">
          <div className="flex items-start gap-3">
            <div className="text-2xl">💡</div>
            <div className="text-sm">
              <p style={{ fontWeight: 600, color: '#076834' }}>
                Liens à usage unique
              </p>
              <p className="text-gray-600 mt-1">
                Chaque lien est valide 48 heures et peut être utilisé une seule fois. Partagez-le par SMS, WhatsApp ou email.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
            Historique des liens ({links.length})
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs" style={{ fontWeight: 600, color: '#076834' }}>
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontWeight: 600, color: '#076834' }}>
                  Lien
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontWeight: 600, color: '#076834' }}>
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontWeight: 600, color: '#076834' }}>
                  Clics
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontWeight: 600, color: '#076834' }}>
                  Créé le
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontWeight: 600, color: '#076834' }}>
                  Expire le
                </th>
                <th className="px-6 py-3 text-left text-xs" style={{ fontWeight: 600, color: '#076834' }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {links.map((link) => (
                <tr key={link.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm" style={{ fontWeight: 600 }}>
                    {link.id}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                        {link.url}
                      </code>
                      <button
                        onClick={() => copyToClipboard(link.url)}
                        className="text-[#076834] hover:text-[#054d26]"
                        title="Copier"
                      >
                        📋
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(link.status)}
                  </td>
                  <td className="px-6 py-4 text-sm" style={{ fontWeight: 600 }}>
                    {link.clicks}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {new Date(link.createdAt).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {new Date(link.expiresAt).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        className="text-sm text-blue-600 hover:underline"
                        style={{ fontWeight: 600 }}
                      >
                        Détails
                      </button>
                      {link.status === 'active' && (
                        <button
                          className="text-sm text-red-600 hover:underline"
                          style={{ fontWeight: 600 }}
                        >
                          Révoquer
                        </button>
                      )}
                    </div>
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
