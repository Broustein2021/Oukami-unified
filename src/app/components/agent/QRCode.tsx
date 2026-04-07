import { useState, useRef } from 'react';

interface QRCodeProps {
  agentCode: string;
}

export default function QRCode({ agentCode }: QRCodeProps) {
  const [qrGenerated, setQrGenerated] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateQRCode = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 300, 300);

    ctx.fillStyle = '#076834';
    for (let i = 0; i < 10; i++) {
      for (let j = 0; j < 10; j++) {
        if (Math.random() > 0.5) {
          ctx.fillRect(i * 30, j * 30, 28, 28);
        }
      }
    }

    ctx.fillStyle = '#F7A400';
    ctx.fillRect(10, 10, 80, 80);
    ctx.fillRect(210, 10, 80, 80);
    ctx.fillRect(10, 210, 80, 80);

    setQrGenerated(true);
  };

  const payload = {
    agent_code: agentCode,
    token: `TK${Date.now().toString(36).toUpperCase()}`,
    expires_at: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
    type: 'qr_subscription',
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="mb-6" style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
          Générer un QR Code
        </h2>

        <div className="text-center">
          {!qrGenerated ? (
            <div>
              <div className="mb-6 p-8 border-2 border-dashed border-gray-300 rounded-xl">
                <div className="text-6xl mb-4">📱</div>
                <p className="text-gray-600">
                  Générez un QR code unique pour permettre à vos clients de démarrer leur souscription
                </p>
              </div>

              <button
                onClick={generateQRCode}
                className="px-8 py-3 rounded-xl text-white transition-all hover:shadow-lg"
                style={{
                  backgroundColor: '#076834',
                  fontWeight: 600,
                  minHeight: '44px',
                }}
              >
                Générer le QR Code
              </button>
            </div>
          ) : (
            <div>
              <div className="mb-6 p-6 bg-gray-50 rounded-xl inline-block">
                <canvas
                  ref={canvasRef}
                  width={300}
                  height={300}
                  className="border-4 border-[#076834] rounded-lg"
                />
              </div>

              <div className="space-y-3">
                <button
                  className="w-full px-6 py-3 rounded-xl border-2 border-[#076834] text-[#076834] hover:bg-[#076834] hover:text-white transition-colors"
                  style={{ fontWeight: 600, minHeight: '44px' }}
                >
                  📥 Télécharger le QR Code
                </button>

                <button
                  className="w-full px-6 py-3 rounded-xl border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                  style={{ fontWeight: 600, minHeight: '44px' }}
                >
                  🖨️ Imprimer
                </button>

                <button
                  onClick={() => setQrGenerated(false)}
                  className="w-full px-6 py-3 rounded-xl border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                  style={{ fontWeight: 600, minHeight: '44px' }}
                >
                  🔄 Générer un nouveau
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="mb-6" style={{ fontFamily: 'Sora', fontWeight: 600, color: '#076834' }}>
          Informations du QR Code
        </h2>

        <div className="space-y-4">
          <div className="p-4 bg-[#FDF8F2] rounded-xl">
            <div className="text-sm text-gray-600 mb-1">Code agent</div>
            <div style={{ fontWeight: 700, color: '#076834', fontFamily: 'monospace' }}>
              {agentCode}
            </div>
          </div>

          <div className="p-4 bg-[#FDF8F2] rounded-xl">
            <div className="text-sm text-gray-600 mb-1">Token</div>
            <div style={{ fontWeight: 700, color: '#076834', fontFamily: 'monospace', fontSize: '0.875rem' }}>
              {payload.token}
            </div>
          </div>

          <div className="p-4 bg-[#FDF8F2] rounded-xl">
            <div className="text-sm text-gray-600 mb-1">Expiration</div>
            <div style={{ fontWeight: 600 }}>
              {new Date(payload.expires_at).toLocaleString('fr-FR')}
            </div>
            <div className="text-xs text-gray-500 mt-1">Valide 48 heures</div>
          </div>

          <div className="p-4 bg-[#FDF8F2] rounded-xl">
            <div className="text-sm text-gray-600 mb-1">Type</div>
            <div style={{ fontWeight: 600 }}>{payload.type}</div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-xl">
          <h3 className="text-sm mb-2" style={{ fontWeight: 600, color: '#076834' }}>
            💡 Comment utiliser ?
          </h3>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• Présentez le QR code à votre client</li>
            <li>• Le client scanne avec son smartphone</li>
            <li>• Il accède directement au formulaire de souscription</li>
            <li>• Vous recevez une notification à chaque étape</li>
          </ul>
        </div>

        <div className="mt-4 p-4 bg-green-50 border-2 border-green-200 rounded-xl">
          <div className="flex items-center gap-2">
            <span className="text-green-600 text-xl">✓</span>
            <span className="text-sm" style={{ fontWeight: 600, color: '#076834' }}>
              QR Code tokenisé et sécurisé
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
