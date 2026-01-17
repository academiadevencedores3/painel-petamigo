import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ProductList from './components/ProductList';
import OrderBoard from './components/OrderBoard';
import Settings from './components/Settings';
import { Role, ViewState } from './types';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [role, setRole] = useState<Role>('MANAGER');
  const [currentView, setCurrentView] = useState<ViewState['view']>('DASHBOARD');

  // Simple Router Switch
  const renderView = () => {
    switch (currentView) {
      case 'DASHBOARD':
        return <Dashboard />;
      case 'PRODUCTS':
        return <ProductList currentRole={role} />;
      case 'ORDERS':
        return <OrderBoard />;
      case 'SETTINGS':
        // Protected Route Logic
        if (role !== 'MANAGER') {
          return (
            <div className="flex flex-col items-center justify-center h-96 text-gray-500">
              <AlertCircle size={48} className="text-red-500 mb-4" />
              <h2 className="text-xl font-bold text-gray-800">Acesso Negado</h2>
              <p>Você não tem permissão para acessar esta área.</p>
              <button 
                onClick={() => setCurrentView('DASHBOARD')}
                className="mt-4 text-emerald-600 underline"
              >
                Voltar ao Dashboard
              </button>
            </div>
          );
        }
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout
      currentRole={role}
      onRoleChange={setRole}
      currentView={currentView}
      onNavigate={setCurrentView}
    >
      {renderView()}
    </Layout>
  );
};

export default App;