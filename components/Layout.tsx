import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Settings as SettingsIcon, 
  LogOut,
  UserCircle
} from 'lucide-react';
import { Role, ViewState } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentRole: Role;
  onRoleChange: (role: Role) => void;
  currentView: ViewState['view'];
  onNavigate: (view: ViewState['view']) => void;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  currentRole, 
  onRoleChange, 
  currentView, 
  onNavigate 
}) => {
  
  const navItems = [
    { id: 'DASHBOARD', label: 'Dashboard', icon: LayoutDashboard, restricted: false },
    { id: 'PRODUCTS', label: 'Produtos', icon: Package, restricted: false },
    { id: 'ORDERS', label: 'Pedidos', icon: ShoppingCart, restricted: false },
    { id: 'SETTINGS', label: 'Configurações', icon: SettingsIcon, restricted: true }, // Restricted to Manager
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col shadow-xl">
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            PetAdmin
          </h1>
          <p className="text-slate-400 text-xs mt-1">Gestão de Loja</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            if (item.restricted && currentRole !== 'MANAGER') return null;
            
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-emerald-600 text-white shadow-lg' 
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Switcher / Footer */}
        <div className="p-4 border-t border-slate-700 bg-slate-800">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center">
              <UserCircle size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-white">
                {currentRole === 'MANAGER' ? 'Gerente' : 'Funcionário'}
              </p>
              <p className="text-xs text-slate-400">Logado</p>
            </div>
          </div>
          
          <label className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-2 block">
            Simular Acesso
          </label>
          <div className="flex bg-slate-900 rounded-lg p-1">
            <button
              onClick={() => onRoleChange('MANAGER')}
              className={`flex-1 text-xs py-1.5 rounded-md transition-colors ${
                currentRole === 'MANAGER' ? 'bg-slate-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Gerente
            </button>
            <button
              onClick={() => onRoleChange('EMPLOYEE')}
              className={`flex-1 text-xs py-1.5 rounded-md transition-colors ${
                currentRole === 'EMPLOYEE' ? 'bg-slate-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Func.
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white shadow-sm sticky top-0 z-10 px-8 py-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">
            {navItems.find(n => n.id === currentView)?.label}
          </h2>
          <button className="text-gray-500 hover:text-red-600 transition-colors" title="Sair">
            <LogOut size={20} />
          </button>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;