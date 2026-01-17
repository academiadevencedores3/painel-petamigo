import React, { useEffect, useState } from 'react';
import { adminService } from '../services/mockAdminData';
import { Product, Role } from '../types';
import { Edit2, Plus, Search, AlertCircle, Eye, Trash2 } from 'lucide-react';
import ProductForm from './ProductForm';

interface ProductListProps {
  currentRole: Role;
}

const ProductList: React.FC<ProductListProps> = ({ currentRole }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | undefined>(undefined);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const canEdit = currentRole === 'MANAGER';

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    setLoading(true);
    adminService.getProducts().then((data) => {
      setProducts(data);
      setLoading(false);
    });
  };

  const handleSave = async (data: any) => {
    setIsSaving(true);
    try {
      await adminService.saveProduct(data);
      setIsFormOpen(false);
      setEditingProduct(undefined);
      loadProducts();
    } catch (error) {
      console.error("Erro ao salvar produto", error);
      alert("Erro ao salvar produto. Tente novamente.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este produto? Esta ação não pode ser desfeita.')) {
      setLoading(true); // Show loading on list while deleting
      try {
        await adminService.deleteProduct(id);
        loadProducts();
      } catch (error) {
        console.error("Erro ao excluir", error);
        setLoading(false);
      }
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleView = (product: Product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 relative">
      {/* Form Modal Overlay */}
      {isFormOpen && (
        <ProductForm 
          initialData={editingProduct}
          onSubmit={handleSave}
          onCancel={() => { setIsFormOpen(false); setEditingProduct(undefined); }}
          isReadOnly={!canEdit}
          isSubmitting={isSaving}
        />
      )}

      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text"
            placeholder="Buscar produto por nome ou categoria..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-gray-700"
          />
        </div>
        {canEdit && (
          <button 
            onClick={() => { setEditingProduct(undefined); setIsFormOpen(true); }}
            className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors shadow-sm font-medium"
          >
            <Plus size={20} />
            Novo Produto
          </button>
        )}
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-500">Atualizando catálogo...</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Produto</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Categoria</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Preço</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Estoque</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-gray-100 flex-shrink-0 overflow-hidden border border-gray-200">
                          <img src={product.imageUrl} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 line-clamp-1">{product.name}</p>
                          <p className="text-xs text-gray-500 line-clamp-1 max-w-[200px]" title={product.description}>
                            {product.description}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700 font-mono">
                      {product.promotionalPrice ? (
                        <div className="flex flex-col">
                          <span className="line-through text-gray-400 text-xs">R$ {product.price.toFixed(2)}</span>
                          <span className="font-bold text-emerald-600">R$ {product.promotionalPrice.toFixed(2)}</span>
                        </div>
                      ) : (
                        <span>R$ {product.price.toFixed(2)}</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`font-medium px-2 py-0.5 rounded text-sm ${
                          product.stock < 5 
                            ? 'bg-red-50 text-red-700 border border-red-100' 
                            : 'text-gray-700'
                        }`}>
                          {product.stock} un
                        </span>
                        {product.stock < 5 && <AlertCircle size={14} className="text-red-500" title="Estoque Baixo" />}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => canEdit ? handleEdit(product) : handleView(product)}
                          className="text-gray-400 hover:text-emerald-600 transition-colors p-2 hover:bg-emerald-50 rounded-lg"
                          title={canEdit ? "Editar" : "Visualizar"}
                        >
                          {canEdit ? <Edit2 size={18} /> : <Eye size={18} />}
                        </button>
                        {canEdit && (
                          <button 
                            onClick={() => handleDelete(product.id)}
                            className="text-gray-400 hover:text-red-600 transition-colors p-2 hover:bg-red-50 rounded-lg"
                            title="Excluir"
                          >
                            <Trash2 size={18} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredProducts.length === 0 && (
            <div className="p-12 text-center">
              <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="text-gray-400" size={24} />
              </div>
              <h3 className="text-lg font-medium text-gray-900">Nenhum produto encontrado</h3>
              <p className="text-gray-500 mt-1">Tente buscar por outro termo ou adicione um novo produto.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ProductList;