import React, { useEffect, useState } from 'react';
import { adminService } from '../services/mockAdminData';
import { StoreSettings } from '../types';
import { Save, AlertOctagon } from 'lucide-react';

const Settings: React.FC = () => {
  const [settings, setSettings] = useState<StoreSettings>({
    freeShippingThreshold: 0,
    cryptoWalletAddress: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    adminService.getSettings().then(data => {
      setSettings(data);
      setLoading(false);
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await adminService.updateSettings(settings);
    setSaving(false);
    setMessage('Configurações salvas com sucesso!');
    setTimeout(() => setMessage(''), 3000);
  };

  if (loading) return <div>Carregando...</div>;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
           Configurações da Loja
        </h2>

        {message && (
          <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg text-sm font-medium">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Logistic Settings */}
          <section>
            <h3 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b border-gray-100">
              Logística & Vendas
            </h3>
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Valor Mínimo para Frete Grátis (R$)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">R$</span>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={settings.freeShippingThreshold}
                    onChange={(e) => setSettings({...settings, freeShippingThreshold: parseFloat(e.target.value)})}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Pedidos acima deste valor terão entrega gratuita calculada no checkout.
                </p>
              </div>
            </div>
          </section>

          {/* Crypto Settings */}
          <section>
            <h3 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b border-gray-100">
              Pagamentos Web3
            </h3>
            <div className="bg-orange-50 border border-orange-100 p-4 rounded-lg mb-4 flex gap-3 items-start">
              <AlertOctagon className="text-orange-500 flex-shrink-0" size={20} />
              <p className="text-sm text-orange-800">
                Atenção: Certifique-se de que o endereço da carteira suporta a rede selecionada (Polygon/Matic). 
                Transferências para endereços incorretos são irreversíveis.
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Endereço da Carteira (USDT - Polygon)
              </label>
              <input
                type="text"
                value={settings.cryptoWalletAddress}
                onChange={(e) => setSettings({...settings, cryptoWalletAddress: e.target.value})}
                className="w-full px-4 py-2 font-mono text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none bg-gray-50"
                placeholder="0x..."
              />
            </div>
          </section>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-2.5 rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50 shadow-md"
            >
              <Save size={18} />
              {saving ? 'Salvando...' : 'Salvar Alterações'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Settings;