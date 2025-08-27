import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Edit, Trash2, Eye, Warehouse, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';
import InventoryModal from '../components/Modals/InventoryModal';
import DeleteConfirmationModal from '../components/Modals/DeleteConfirmationModal';

const Inventario = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [inventoryItems, setInventoryItems] = useState([
    { id: 1, productoId: 1, producto: 'Laptop Dell XPS 13', codigo: 'DELL-XPS-001', ubicacion: 'A-01-15', stockActual: 15, stockMinimo: 5, stockMaximo: 50, ultimoMovimiento: '2025-01-14', tipoMovimiento: 'Entrada' },
    { id: 2, productoId: 2, producto: 'Smartphone iPhone 15', codigo: 'APPLE-IP15-001', ubicacion: 'B-02-08', stockActual: 3, stockMinimo: 10, stockMaximo: 30, ultimoMovimiento: '2025-01-13', tipoMovimiento: 'Salida' },
    { id: 3, productoId: 3, producto: 'Auriculares Sony WH-1000XM4', codigo: 'SONY-WH-001', ubicacion: 'C-03-22', stockActual: 25, stockMinimo: 8, stockMaximo: 40, ultimoMovimiento: '2025-01-15', tipoMovimiento: 'Entrada' },
    { id: 4, productoId: 4, producto: 'Tablet Samsung Galaxy Tab S9', codigo: 'SAMSUNG-TAB-001', ubicacion: 'A-01-20', stockActual: 0, stockMinimo: 5, stockMaximo: 25, ultimoMovimiento: '2025-01-12', tipoMovimiento: 'Salida' }
  ]);

  // Mock data for products for the InventoryModal
  const mockProducts = [
    { id: 1, nombre: 'Laptop Dell XPS 13', codigo: 'DELL-XPS-001', categoria: 'Electrónicos', precio: 1299.99, stock: 15, stockMinimo: 5, estado: 'Activo' },
    { id: 2, nombre: 'Smartphone iPhone 15', codigo: 'APPLE-IP15-001', categoria: 'Electrónicos', precio: 999.99, stock: 3, stockMinimo: 10, estado: 'Activo' },
    { id: 3, nombre: 'Auriculares Sony WH-1000XM4', codigo: 'SONY-WH-001', categoria: 'Audio', precio: 349.99, stock: 25, stockMinimo: 8, estado: 'Activo' },
    { id: 4, nombre: 'Tablet Samsung Galaxy Tab S9', codigo: 'SAMSUNG-TAB-001', categoria: 'Electrónicos', precio: 649.99, stock: 0, stockMinimo: 5, estado: 'Inactivo' }
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add', 'edit', 'view'
  const [selectedItem, setSelectedItem] = useState(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const handleAddItem = () => {
    setSelectedItem(null);
    setModalMode('add');
    setIsModalOpen(true);
  };

  const handleEditItem = (item) => {
    setSelectedItem(item);
    setModalMode('edit');
    setIsModalOpen(true);
  };

  const handleViewItem = (item) => {
    setSelectedItem(item);
    setModalMode('view');
    setIsModalOpen(true);
  };

  const handleDeleteClick = (item) => {
    setItemToDelete(item);
    setIsDeleteModalOpen(true);
  };

  const handleSaveItem = (itemData) => {
    if (modalMode === 'add') {
      const newId = inventoryItems.length > 0 ? Math.max(...inventoryItems.map(i => i.id)) + 1 : 1;
      const product = mockProducts.find(p => p.id === parseInt(itemData.productoId));
      setInventoryItems(prev => [...prev, { ...itemData, id: newId, producto: product ? product.nombre : 'N/A', codigo: product ? product.codigo : 'N/A' }]);
    } else if (modalMode === 'edit') {
      setInventoryItems(prev => prev.map(i => (i.id === selectedItem.id ? { ...i, ...itemData } : i)));
    }
  };

  const handleConfirmDelete = () => {
    setInventoryItems(prev => prev.filter(i => i.id !== itemToDelete.id));
    setIsDeleteModalOpen(false);
    setItemToDelete(null);
  };

  const getStockStatus = (actual, minimo, maximo) => {
    if (actual === 0) return { color: 'text-red-600 bg-red-50', text: 'Sin stock', icon: AlertTriangle };
    if (actual <= minimo) return { color: 'text-yellow-600 bg-yellow-50', text: 'Stock bajo', icon: AlertTriangle };
    if (actual >= maximo * 0.8) return { color: 'text-blue-600 bg-blue-50', text: 'Stock alto', icon: TrendingUp };
    return { color: 'text-green-600 bg-green-50', text: 'Stock normal', icon: Warehouse };
  };

  const getMovimientoColor = (tipo) => {
    return tipo === 'Entrada' ? 'text-green-600' : 'text-red-600';
  };

  const getMovimientoIcon = (tipo) => {
    return tipo === 'Entrada' ? TrendingUp : TrendingDown;
  };

  const filteredInventoryItems = inventoryItems.filter(item =>
    item.producto.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.ubicacion.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Inventario</h1>
          <p className="text-gray-600 mt-1">Controla el stock y movimientos de productos</p>
        </div>
        <motion.button
          onClick={handleAddItem}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-xl font-medium shadow-lg"
        >
          <Warehouse className="w-4 h-4" />
          Nuevo Registro
        </motion.button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Productos</p>
              <p className="text-2xl font-bold text-gray-900">456</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
              <Warehouse className="w-6 h-6 text-white" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Stock Bajo</p>
              <p className="text-2xl font-bold text-yellow-600">12</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Sin Stock</p>
              <p className="text-2xl font-bold text-red-600">3</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-600 rounded-xl flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-white" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Valor Total</p>
              <p className="text-2xl font-bold text-gray-900">$2.4M</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar en inventario..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ubicación</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock Actual</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Último Movimiento</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredInventoryItems.map((item, index) => {
                const stockStatus = getStockStatus(item.stockActual, item.stockMinimo, item.stockMaximo);
                const StatusIcon = stockStatus.icon;
                const MovimientoIcon = getMovimientoIcon(item.tipoMovimiento);
                
                return (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-r from-teal-500 to-cyan-600 rounded-full flex items-center justify-center">
                          <Warehouse className="w-5 h-5 text-white" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{item.producto}</div>
                          <div className="text-sm text-gray-500">{item.codigo}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-mono">
                      {item.ubicacion}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-bold text-gray-900">{item.stockActual} unidades</div>
                      <div className="text-xs text-gray-500">
                        Min: {item.stockMinimo} | Max: {item.stockMaximo}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${stockStatus.color}`}>
                        <StatusIcon className="w-4 h-4" />
                        <span className="text-xs font-medium">{stockStatus.text}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <MovimientoIcon className={`w-4 h-4 ${getMovimientoColor(item.tipoMovimiento)}`} />
                        <div>
                          <div className="text-sm text-gray-900">{item.ultimoMovimiento}</div>
                          <div className={`text-xs font-medium ${getMovimientoColor(item.tipoMovimiento)}`}>
                            {item.tipoMovimiento}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <button onClick={() => handleViewItem(item)} className="text-blue-600 hover:text-blue-900 p-1 rounded transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleEditItem(item)} className="text-green-600 hover:text-green-900 p-1 rounded transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDeleteClick(item)} className="text-red-600 hover:text-red-900 p-1 rounded transition-colors">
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

      <InventoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        item={selectedItem}
        mode={modalMode}
        onSave={handleSaveItem}
        products={mockProducts}
      />

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        itemName="registro de inventario"
      />
    </motion.div>
  );
};

export default Inventario;