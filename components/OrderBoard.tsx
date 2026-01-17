import React, { useEffect, useState } from 'react';
import { adminService } from '../services/mockAdminData';
import { Order, OrderStatus } from '../types';
import { MapPin, CreditCard, ChevronRight, CheckCircle, Package, Truck, Clock, Coins } from 'lucide-react';

const OrderBoard: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    adminService.getOrders().then((data) => {
      setOrders(data);
      setLoading(false);
    });
  };

  const handleStatusChange = async (orderId: string, currentStatus: OrderStatus) => {
    let nextStatus: OrderStatus;
    switch (currentStatus) {
      case 'PENDING': nextStatus = 'PICKING'; break;
      case 'PICKING': nextStatus = 'DELIVERING'; break;
      case 'DELIVERING': nextStatus = 'COMPLETED'; break;
      default: return;
    }

    await adminService.updateOrderStatus(orderId, nextStatus);
    loadOrders();
  };

  const columns: { id: OrderStatus; label: string; icon: React.ElementType; color: string }[] = [
    { id: 'PENDING', label: 'Pendentes', icon: Clock, color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
    { id: 'PICKING', label: 'Em Separação', icon: Package, color: 'bg-blue-50 text-blue-700 border-blue-200' },
    { id: 'DELIVERING', label: 'Em Rota', icon: Truck, color: 'bg-purple-50 text-purple-700 border-purple-200' },
    { id: 'COMPLETED', label: 'Concluídos', icon: CheckCircle, color: 'bg-green-50 text-green-700 border-green-200' },
  ];

  if (loading) return <div className="text-center py-12 text-gray-500">Carregando pedidos...</div>;

  return (
    <div className="flex gap-6 overflow-x-auto pb-6 h-[calc(100vh-140px)]">
      {columns.map((col) => {
        const colOrders = orders.filter(o => o.status === col.id);
        const Icon = col.icon;
        
        return (
          <div key={col.id} className="flex-none w-80 flex flex-col h-full bg-gray-100 rounded-xl p-2">
            <div className={`p-3 mb-2 rounded-lg border flex items-center gap-2 ${col.color}`}>
              <Icon size={18} />
              <h3 className="font-semibold">{col.label}</h3>
              <span className="ml-auto bg-white/50 px-2 py-0.5 rounded text-sm font-bold">
                {colOrders.length}
              </span>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 px-1">
              {colOrders.map(order => (
                <div key={order.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-gray-800">#{order.id}</span>
                    <span className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>
                  
                  <p className="font-medium text-gray-900 mb-1">{order.customerName}</p>
                  
                  <div className="flex items-start gap-2 text-xs text-gray-500 mb-3">
                    <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                    <p className="line-clamp-2">{order.customerAddress}</p>
                  </div>

                  <div className="border-t border-gray-100 pt-2 mb-3">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>{item.quantity}x {item.productName}</span>
                      </div>
                    ))}
                    <div className="flex justify-between font-bold text-gray-800 mt-2">
                      <span>Total:</span>
                      <span>R$ {order.total.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-2 rounded text-xs mb-3 space-y-1">
                     <div className="flex items-center gap-1.5 font-medium text-gray-700">
                        {order.paymentMethod === 'USDT' ? <Coins size={12} className="text-green-600" /> : <CreditCard size={12} />}
                        {order.paymentMethod}
                     </div>
                     {order.paymentMethod === 'USDT' && order.transactionHash && (
                       <div className="text-[10px] text-gray-400 break-all font-mono">
                         Tx: {order.transactionHash}
                       </div>
                     )}
                  </div>

                  {order.status !== 'COMPLETED' && (
                    <button 
                      onClick={() => handleStatusChange(order.id, order.status)}
                      className="w-full flex items-center justify-center gap-1 bg-gray-900 text-white text-xs py-2 rounded hover:bg-emerald-600 transition-colors"
                    >
                      Mover p/ Próxima Etapa <ChevronRight size={14} />
                    </button>
                  )}
                </div>
              ))}
              {colOrders.length === 0 && (
                <div className="text-center text-gray-400 text-sm py-8 italic">
                  Vazio
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default OrderBoard;