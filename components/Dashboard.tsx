import React, { useEffect, useState } from 'react';
import { adminService } from '../services/mockAdminData';
import { DollarSign, ShoppingBag, AlertTriangle, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({ salesToday: 0, pendingOrders: 0, lowStockProducts: 0 });
  const [loading, setLoading] = useState(true);

  // Mock chart data
  const chartData = [
    { name: 'Seg', vendas: 400 },
    { name: 'Ter', vendas: 300 },
    { name: 'Qua', vendas: 200 },
    { name: 'Qui', vendas: 278 },
    { name: 'Sex', vendas: 189 },
    { name: 'Sab', vendas: 239 },
    { name: 'Dom', vendas: 349 },
  ];

  useEffect(() => {
    adminService.getDashboardStats().then(data => {
      setStats(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="flex justify-center p-12 text-gray-400">Carregando dashboard...</div>;

  return (
    <div className="space-y-6">
      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sales Card */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Vendas Hoje</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">
              R$ {stats.salesToday.toFixed(2)}
            </h3>
            <span className="text-xs text-green-600 flex items-center gap-1 mt-2">
              <TrendingUp size={12} /> +12% vs ontem
            </span>
          </div>
          <div className="p-3 bg-emerald-100 rounded-full text-emerald-600">
            <DollarSign size={24} />
          </div>
        </div>

        {/* Pending Orders Card */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Pedidos Pendentes</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">
              {stats.pendingOrders}
            </h3>
            <span className="text-xs text-orange-600 mt-2 block">
              Requer atenção imediata
            </span>
          </div>
          <div className="p-3 bg-orange-100 rounded-full text-orange-600">
            <ShoppingBag size={24} />
          </div>
        </div>

        {/* Low Stock Card */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Estoque Baixo</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">
              {stats.lowStockProducts}
            </h3>
            <span className="text-xs text-red-600 mt-2 block">
              Produtos com &lt; 5 unidades
            </span>
          </div>
          <div className="p-3 bg-red-100 rounded-full text-red-600">
            <AlertTriangle size={24} />
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-96">
        <h3 className="text-lg font-semibold text-gray-800 mb-6">Desempenho Semanal</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
            <XAxis dataKey="name" tick={{fill: '#6b7280'}} axisLine={false} tickLine={false} />
            <YAxis tick={{fill: '#6b7280'}} axisLine={false} tickLine={false} tickFormatter={(value) => `R$${value}`} />
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              cursor={{fill: '#f3f4f6'}}
            />
            <Bar dataKey="vendas" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;