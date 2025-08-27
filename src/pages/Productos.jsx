import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Edit, Trash2, Eye, Package, AlertTriangle } from 'lucide-react';
import ProductModal from '../components/Modals/ProductModal';
import DeleteConfirmationModal from '../components/Modals/DeleteConfirmationModal';

const Productos = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState([
    { id: 1, nombre: 'Laptop Dell XPS 13', codigo: 'DELL-XPS-001', categoria: 'Electrónicos', precio: 1299.99, stock: 15, stockMinimo: 5, estado: 'Activo' },
    { id: 2, nombre: 'Smartphone iPhone 15', codigo: 'APPLE-IP15-001', categoria: 'Electrónicos', precio: 999.99, stock: 3, stockMinimo: 10, estado: 'Activo' },
    { id: 3, nombre: 'Auriculares Sony WH-1000XM4', codigo: 'SONY-WH-001', categoria: 'Audio', precio: 349.99, stock: 25, stockMinimo: 8, estado: 'Activo' },
    { id: 4, nombre: 'Tablet Samsung Galaxy Tab S9', codigo: 'SAMSUNG-TAB-001', categoria: 'Electrónicos', precio: 649.99, stock: 0, stockMinimo: 5, estado: 'Inactivo' }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add', 'edit', 'view'
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setModalMode('add');
    setIsModalOpen(true);
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setModalMode('edit');
    setIsModalOpen(true);
  };

  const handleViewProduct = (product) => {
    setSelectedProduct(product);
    setModalMode('view');
    setIsModalOpen(true);
  };

  const handleDeleteClick = (product) => {
    setProductToDelete(product);
    setIsDeleteModalOpen(true);
  };

  const handleSaveProduct = (productData) => {
    if (modalMode === 'add') {
      setProducts(prev => [...prev, { ...productData, id: prev.length + 1 }]);
    } else if (modalMode === 'edit') {
      setProducts(prev => prev.map(p => (p.id === selectedProduct.id ? { ...p, ...productData } : p)));
    }
  };

  const handleConfirmDelete = () => {
    setProducts(prev => prev.filter(p => p.id !== productToDelete.id));
    setIsDeleteModalOpen(false);
    setProductToDelete(null);
  };

  const getCategoriaColor = (categoria) => {
    switch (categoria) {
      case 'Electrónicos': return 'bg-blue-100 text-blue-800';
      case 'Audio': return 'bg-purple-100 text-purple-800';
      case 'Accesorios': return 'bg-green-100 text-green-800';
      case 'Hogar': return 'bg-orange-100 text-orange-800';
      case 'Oficina': return 'bg-cyan-100 text-cyan-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEstadoColor = (estado) => {
    return estado === 'Activo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  const getStockStatus = (stock, stockMinimo) => {
    if (stock === 0) return { color: 'text-red-600', icon: AlertTriangle, text: 'Sin stock' };
    if (stock <= stockMinimo) return { color: 'text-yellow-600', icon: AlertTriangle, text: 'Stock bajo' };
    return { color: 'text-green-600', icon: Package, text: 'Stock normal' };
  };

  const filteredProducts = products.filter(product =>
    product.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.categoria.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Productos</h1>
          <p className="text-gray-600 mt-1">Administra tu catálogo de productos</p>
        </div>
        <motion.button
          onClick={handleAddProduct}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl font-medium shadow-lg"
        >
          <Package className="w-4 h-4" />
          Nuevo Producto
        </motion.button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="w-4 h-4" />
              Filtros
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Producto</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Categoría</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Precio</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map((producto, index) => {
                const stockStatus = getStockStatus(producto.stock, producto.stockMinimo);
                const StockIcon = stockStatus.icon;
                
                return (
                  <motion.tr
                    key={producto.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                          <Package className="w-5 h-5 text-white" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{producto.nombre}</div>
                          <div className="text-sm text-gray-500">{producto.codigo}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoriaColor(producto.categoria)}`}>
                        {producto.categoria}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      ${producto.precio.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <StockIcon className={`w-4 h-4 ${stockStatus.color}`} />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{producto.stock} unidades</div>
                          <div className={`text-xs ${stockStatus.color}`}>{stockStatus.text}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getEstadoColor(producto.estado)}`}>
                        {producto.estado}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <button onClick={() => handleViewProduct(producto)} className="text-blue-600 hover:text-blue-900 p-1 rounded transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleEditProduct(producto)} className="text-green-600 hover:text-green-900 p-1 rounded transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDeleteClick(producto)} className="text-red-600 hover:text-red-900 p-1 rounded transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={selectedProduct}
        mode={modalMode}
        onSave={handleSaveProduct}
      />

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        itemName="producto"
      />
    </motion.div>
  );
};

export default Productos;