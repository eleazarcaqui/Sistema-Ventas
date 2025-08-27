import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, PlusCircle, ShoppingCart, MinusCircle } from 'lucide-react';

const ProductSelectionModal = ({ isOpen, onClose, products, onAddProductsToCart }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProducts, setSelectedProducts] = useState({}); // { productId: quantity }

  useEffect(() => {
    if (!isOpen) {
      setSearchTerm('');
      setSelectedProducts({});
    }
  }, [isOpen]);

  const handleQuantityChange = (productId, quantity) => {
    setSelectedProducts(prev => {
      const newQuantity = parseInt(quantity, 10);
      if (newQuantity > 0) {
        return { ...prev, [productId]: newQuantity };
      } else {
        const newState = { ...prev };
        delete newState[productId];
        return newState;
      }
    });
  };

  const handleAddClick = (product) => {
    setSelectedProducts(prev => {
      const currentQuantity = prev[product.id] || 0;
      return { ...prev, [product.id]: currentQuantity + 1 };
    });
  };

  const handleRemoveClick = (product) => {
    setSelectedProducts(prev => {
      const currentQuantity = prev[product.id] || 0;
      if (currentQuantity > 1) {
        return { ...prev, [product.id]: currentQuantity - 1 };
      } else {
        const newState = { ...prev };
        delete newState[product.id];
        return newState;
      }
    });
  };

  const handleAddToCart = () => {
    const itemsToAdd = Object.keys(selectedProducts).map(productId => {
      const product = products.find(p => p.id === parseInt(productId));
      return {
        productoId: product.id,
        nombre: product.nombre,
        cantidad: selectedProducts[productId],
        precio: product.precio
      };
    });
    onAddProductsToCart(itemsToAdd);
    onClose();
  };

  const filteredProducts = products.filter(product =>
    product.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.codigo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalItemsInCart = Object.values(selectedProducts).reduce((sum, qty) => sum + qty, 0);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-3xl relative max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl flex items-center justify-center">
                <ShoppingCart className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Seleccionar Productos</h2>
            </div>

            <div className="relative mb-4">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar producto por nombre o código..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

            <div className="flex-1 overflow-y-auto pr-2 -mr-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map(product => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-center justify-between"
                    >
                      <div>
                        <h3 className="font-semibold text-gray-900">{product.nombre}</h3>
                        <p className="text-sm text-gray-600">Cód: {product.codigo} | Stock: {product.stock}</p>
                        <p className="text-lg font-bold text-gray-800">${product.precio.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleRemoveClick(product)}
                          disabled={!selectedProducts[product.id] || selectedProducts[product.id] === 0}
                          className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <MinusCircle className="w-5 h-5" />
                        </button>
                        <input
                          type="number"
                          min="0"
                          value={selectedProducts[product.id] || 0}
                          onChange={(e) => handleQuantityChange(product.id, e.target.value)}
                          className="w-16 text-center border border-gray-300 rounded-lg py-1"
                        />
                        <button
                          type="button"
                          onClick={() => handleAddClick(product)}
                          disabled={product.stock <= (selectedProducts[product.id] || 0)}
                          className="p-2 rounded-full bg-green-100 text-green-600 hover:bg-green-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <PlusCircle className="w-5 h-5" />
                        </button>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <p className="text-gray-600 col-span-2 text-center py-8">No se encontraron productos.</p>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6 border-t pt-4 border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <motion.button
                type="button"
                onClick={handleAddToCart}
                disabled={totalItemsInCart === 0}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-5 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-lg hover:shadow-xl transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Agregar ({totalItemsInCart}) al Carrito
                </div>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProductSelectionModal;