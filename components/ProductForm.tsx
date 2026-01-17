import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { Upload, X, Loader2 } from 'lucide-react';

interface ProductFormProps {
  initialData?: Product;
  onSubmit: (data: Omit<Product, 'id'> & { id?: string }) => void;
  onCancel: () => void;
  isReadOnly: boolean;
  isSubmitting?: boolean;
}

const ProductForm: React.FC<ProductFormProps> = ({ initialData, onSubmit, onCancel, isReadOnly, isSubmitting = false }) => {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    description: initialData?.description || '',
    category: initialData?.category || '',
    price: initialData?.price?.toString() || '',
    stock: initialData?.stock?.toString() || '',
    promotionalPrice: initialData?.promotionalPrice?.toString() || '',
    imageUrl: initialData?.imageUrl || ''
  });

  const [previewUrl, setPreviewUrl] = useState<string>(initialData?.imageUrl || '');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setFormData((prev) => ({ ...prev, imageUrl: url }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isReadOnly || isSubmitting) return;

    const submissionData = {
      ...formData,
      id: initialData?.id,
      price: parseFloat(formData.price) || 0,
      stock: parseInt(formData.stock) || 0,
      promotionalPrice: formData.promotionalPrice ? parseFloat(formData.promotionalPrice) : undefined
    };

    onSubmit(submissionData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl my-auto animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h3 className="text-xl font-bold text-gray-800">
            {initialData ? 'Editar Produto' : 'Novo Produto'}
          </h3>
          <button 
            onClick={onCancel} 
            disabled={isSubmitting}
            className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-full transition-colors disabled:opacity-50"
          >
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Image Section */}
            <div className="w-full md:w-1/3">
              <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-4 bg-gray-50 hover:bg-gray-100 transition-colors h-48 relative overflow-hidden">
                {previewUrl ? (
                  <div className="relative group w-full h-full flex items-center justify-center">
                    <img src={previewUrl} alt="Preview" className="max-h-full max-w-full object-contain rounded-md shadow-sm" />
                    {!isReadOnly && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-md cursor-pointer">
                         <p className="text-white text-sm font-medium flex items-center gap-1">
                           <Upload size={16} /> Alterar
                         </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="bg-gray-200 p-3 rounded-full inline-block mb-3">
                      <Upload className="text-gray-500" size={24} />
                    </div>
                    <p className="text-xs text-gray-500 font-medium">Upload de Imagem</p>
                  </div>
                )}
                
                {!isReadOnly && (
                  <input 
                    type="file" 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={handleImageChange}
                    accept="image/*"
                    disabled={isSubmitting}
                  />
                )}
              </div>
            </div>

            {/* Inputs Section */}
            <div className="w-full md:w-2/3 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Produto <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  name="name"
                  required
                  disabled={isReadOnly || isSubmitting}
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none disabled:bg-gray-100 text-gray-900 placeholder-gray-400"
                  placeholder="Ex: Ração Golden 15kg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Categoria <span className="text-red-500">*</span></label>
                <select
                  name="category"
                  required
                  disabled={isReadOnly || isSubmitting}
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none disabled:bg-gray-100 text-gray-900 bg-white"
                >
                  <option value="" disabled>Selecione uma categoria...</option>
                  <option value="Alimentação">Alimentação</option>
                  <option value="Brinquedos">Brinquedos</option>
                  <option value="Conforto">Conforto</option>
                  <option value="Higiene">Higiene</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preço (R$) <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    name="price"
                    required
                    min="0"
                    step="0.01"
                    disabled={isReadOnly || isSubmitting}
                    value={formData.price}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none disabled:bg-gray-100 text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Estoque <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    name="stock"
                    required
                    min="0"
                    disabled={isReadOnly || isSubmitting}
                    value={formData.stock}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none disabled:bg-gray-100 text-gray-900"
                  />
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Descrição <span className="text-red-500">*</span></label>
            <textarea
              name="description"
              required
              disabled={isReadOnly || isSubmitting}
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none disabled:bg-gray-100 text-gray-900 placeholder-gray-400 resize-none"
              placeholder="Descreva as características principais do produto..."
            />
          </div>

          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <label className="block text-sm font-medium text-gray-700 mb-1">Preço Promocional (Opcional)</label>
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <input
                  type="number"
                  name="promotionalPrice"
                  min="0"
                  step="0.01"
                  disabled={isReadOnly || isSubmitting}
                  value={formData.promotionalPrice}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none disabled:bg-gray-100 text-gray-900 bg-white"
                  placeholder="0.00"
                />
              </div>
              <div className="text-xs text-gray-500 max-w-[50%]">
                Se preenchido, este valor será exibido com destaque na loja. Deixe em branco para remover a promoção.
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          {!isReadOnly && (
            <div className="flex gap-3 justify-end pt-2">
              <button
                type="button"
                onClick={onCancel}
                disabled={isSubmitting}
                className="px-6 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 font-medium transition-colors disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 shadow-md transition-all hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting && <Loader2 size={18} className="animate-spin" />}
                {isSubmitting ? 'Salvando...' : 'Salvar Produto'}
              </button>
            </div>
          )}
          {isReadOnly && (
             <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-6 py-2.5 rounded-lg bg-gray-800 text-white font-medium hover:bg-gray-900 transition-colors"
                >
                  Fechar
                </button>
             </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default ProductForm;