import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Edit, Trash2, Eye, ShoppingCart, FileText, CreditCard, Send, UserPlus } from 'lucide-react';
import SaleModal from '../components/Modals/SaleModal';
import DeleteConfirmationModal from '../components/Modals/DeleteConfirmationModal';
import ProductSelectionModal from '../components/Modals/ProductSelectionModal';
import ClientSelectionModal from '../components/Modals/ClientSelectionModal';

const Ventas = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sales, setSales] = useState([
    { id: 'V-001', cliente: 'Empresa ABC S.A.', fecha: '2025-01-15', total: 2450.00, estado: 'Completada', facturada: true, metodoPago: 'Transferencia', items: [{ productoId: 1, nombre: 'Laptop Dell XPS 13', cantidad: 1, precio: 1299.99 }, { productoId: 3, nombre: 'Auriculares Sony WH-1000XM4', cantidad: 3, precio: 349.99 }] },
    { id: 'V-002', cliente: 'Comercial XYZ', fecha: '2025-01-15', total: 1890.50, estado: 'Pendiente', facturada: false, metodoPago: 'Tarjeta', items: [{ productoId: 2, nombre: 'Smartphone iPhone 15', cantidad: 1, precio: 999.99 }, { productoId: 4, nombre: 'Tablet Samsung Galaxy Tab S9', cantidad: 1, precio: 649.99 }, { productoId: 3, nombre: 'Auriculares Sony WH-1000XM4', cantidad: 1, precio: 349.99 }] },
    { id: 'V-003', cliente: 'Distribuidora Norte', fecha: '2025-01-14', total: 3200.75, estado: 'Completada', facturada: true, metodoPago: 'Efectivo', items: [{ productoId: 1, nombre: 'Laptop Dell XPS 13', cantidad: 2, precio: 1299.99 }, { productoId: 2, nombre: 'Smartphone iPhone 15', cantidad: 1, precio: 999.99 }] },
    { id: 'V-004', cliente: 'Retail Sur', fecha: '2025-01-14', total: 750.25, estado: 'Cancelada', facturada: false, metodoPago: 'Tarjeta', items: [{ productoId: 4, nombre: 'Tablet Samsung Galaxy Tab S9', cantidad: 1, precio: 649.99 }] },
    { id: 'V-005', cliente: 'Mayorista Premium', fecha: '2025-01-13', total: 4680.00, estado: 'Completada', facturada: true, metodoPago: 'Transferencia', items: [{ productoId: 1, nombre: 'Laptop Dell XPS 13', cantidad: 3, precio: 1299.99 }, { productoId: 3, nombre: 'Auriculares Sony WH-1000XM4', cantidad: 2, precio: 349.99 }] }
  ]);

  // Mock data for products and clients for the SaleModal
  const [mockProducts, setMockProducts] = useState([
    { id: 1, nombre: 'Laptop Dell XPS 13', codigo: 'DELL-XPS-001', categoria: 'Electrónicos', precio: 1299.99, stock: 15, stockMinimo: 5, estado: 'Activo' },
    { id: 2, nombre: 'Smartphone iPhone 15', codigo: 'APPLE-IP15-001', categoria: 'Electrónicos', precio: 999.99, stock: 3, stockMinimo: 10, estado: 'Activo' },
    { id: 3, nombre: 'Auriculares Sony WH-1000XM4', codigo: 'SONY-WH-001', categoria: 'Audio', precio: 349.99, stock: 25, stockMinimo: 8, estado: 'Activo' },
    { id: 4, nombre: 'Tablet Samsung Galaxy Tab S9', codigo: 'SAMSUNG-TAB-001', categoria: 'Electrónicos', precio: 649.99, stock: 0, stockMinimo: 5, estado: 'Inactivo' }
  ]);
  const [mockClients, setMockClients] = useState([
    { id: 1, nombre: 'Empresa ABC S.A.', contacto: 'Roberto Silva', email: 'roberto@abc.com', telefono: '+1234567890', ciudad: 'Madrid', estado: 'Activo' },
    { id: 2, nombre: 'Comercial XYZ', contacto: 'Laura Mendez', email: 'laura@xyz.com', telefono: '+1234567891', ciudad: 'Barcelona', estado: 'Activo' },
    { id: 3, nombre: 'Distribuidora Norte', contacto: 'Miguel Torres', email: 'miguel@norte.com', telefono: '+1234567892', ciudad: 'Valencia', estado: 'Inactivo' },
    { id: 4, nombre: 'Retail Sur', contacto: 'Carmen Ruiz', email: 'carmen@sur.com', telefono: '+1234567893', ciudad: 'Sevilla', estado: 'Activo' },
    { id: 5, nombre: 'Mayorista Premium', contacto: 'Sofía Ruiz', email: 'sofia@premium.com', telefono: '+1234567893', ciudad: 'Sevilla', estado: 'Activo' }
  ]);

  const [isSaleModalOpen, setIsSaleModalOpen] = useState(false);
  const [saleModalMode, setSaleModalMode] = useState('add'); // 'add', 'edit', 'view'
  const [selectedSale, setSelectedSale] = useState(null);

  const [isProductSelectionModalOpen, setIsProductSelectionModalOpen] = useState(false);
  const [isClientSelectionModalOpen, setIsClientSelectionModalOpen] = useState(false);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [saleToDelete, setSaleToDelete] = useState(null);

  // State for new sale in progress
  const [newSaleData, setNewSaleData] = useState({
    cliente: '',
    fecha: new Date().toISOString().split('T')[0],
    items: [],
    metodoPago: 'Tarjeta',
    estado: 'Pendiente',
    facturada: false,
    total: 0
  });

  const handleAddSale = () => {
    // Reset new sale data for a fresh start
    setNewSaleData({
      cliente: '',
      fecha: new Date().toISOString().split('T')[0],
      items: [],
      metodoPago: 'Tarjeta',
      estado: 'Pendiente',
      facturada: false,
      total: 0
    });
    setSelectedSale(null);
    setSaleModalMode('add');
    setIsSaleModalOpen(true);
  };

  const handleEditSale = (sale) => {
    setSelectedSale(sale);
    setSaleModalMode('edit');
    setIsSaleModalOpen(true);
  };

  const handleViewSale = (sale) => {
    setSelectedSale(sale);
    setSaleModalMode('view');
    setIsSaleModalOpen(true);
  };

  const handleDeleteClick = (sale) => {
    setSaleToDelete(sale);
    setIsDeleteModalOpen(true);
  };

  const handleSaveSale = (saleData) => {
    if (saleModalMode === 'add') {
      const newId = `V-${(sales.length + 1).toString().padStart(3, '0')}`;
      setSales(prev => [...prev, { ...saleData, id: newId }]);
    } else if (saleModalMode === 'edit') {
      setSales(prev => prev.map(s => (s.id === selectedSale.id ? { ...s, ...saleData } : s)));
    }
  };

  const handleConfirmDelete = () => {
    setSales(prev => prev.filter(s => s.id !== saleToDelete.id));
    setIsDeleteModalOpen(false);
    setSaleToDelete(null);
  };

  const handleEmitirFactura = (saleId) => {
    setSales(prev => prev.map(sale =>
      sale.id === saleId ? { ...sale, facturada: true } : sale
    ));
    alert(`Factura electrónica emitida para la venta ${saleId}!`);
  };

  // New Sale Flow Handlers
  const handleStartNewSaleFromProducts = () => {
    setNewSaleData({ // Reset newSaleData
      cliente: '',
      fecha: new Date().toISOString().split('T')[0],
      items: [],
      metodoPago: 'Tarjeta',
      estado: 'Pendiente',
      facturada: false,
      total: 0
    });
    setIsProductSelectionModalOpen(true);
  };

  const handleAddProductsToNewSale = (items) => {
    setNewSaleData(prev => {
      const updatedItems = [...prev.items, ...items];
      const newTotal = updatedItems.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
      return {
        ...prev,
        items: updatedItems,
        total: newTotal
      };
    });
    setIsProductSelectionModalOpen(false); // Close product selection modal
    setIsSaleModalOpen(true); // Open SaleModal to finalize
  };

  const handleSelectClientForNewSale = (client) => {
    setNewSaleData(prev => ({
      ...prev,
      cliente: client.nombre // Assuming client.nombre is what you want to store
    }));
    setIsClientSelectionModalOpen(false); // Close client selection modal
    setIsSaleModalOpen(true); // Open SaleModal to finalize
  };

  const handleAddNewClient = (newClientData) => {
    const newId = mockClients.length > 0 ? Math.max(...mockClients.map(c => c.id)) + 1 : 1;
    const clientWithId = { ...newClientData, id: newId };
    setMockClients(prev => [...prev, clientWithId]);
    // Automatically select the newly added client
    setNewSaleData(prev => ({
      ...prev,
      cliente: clientWithId.nombre
    }));
    setIsClientSelectionModalOpen(false); // Close client selection modal
    setIsSaleModalOpen(true); // Open SaleModal to finalize
  };


  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'Completada': return 'bg-green-100 text-green-800';
      case 'Pendiente': return 'bg-yellow-100 text-yellow-800';
      case 'Cancelada': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMetodoPagoColor = (metodo) => {
    switch (metodo) {
      case 'Transferencia': return 'bg-blue-100 text-blue-800';
      case 'Tarjeta': return 'bg-purple-100 text-purple-800';
      case 'Efectivo': return 'bg-green-100 text-green-800';
      case 'Yape': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredSales = sales.filter(sale =>
    sale.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sale.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sale.estado.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Ventas</h1>
          <p className="text-gray-600 mt-1">Administra tus transacciones y facturación electrónica</p>
        </div>
        <div className="flex gap-3">
          <motion.button
            onClick={handleStartNewSaleFromProducts}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-xl font-medium shadow-lg"
          >
            <ShoppingCart className="w-4 h-4" />
            Nueva Venta (Productos)
          </motion.button>
          <motion.button
            onClick={() => {
              setNewSaleData({ // Reset newSaleData
                cliente: '',
                fecha: new Date().toISOString().split('T')[0],
                items: [],
                metodoPago: 'Tarjeta',
                estado: 'Pendiente',
                facturada: false,
                total: 0
              });
              setIsClientSelectionModalOpen(true);
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-medium shadow-lg"
          >
            <UserPlus className="w-4 h-4" />
            Nueva Venta (Cliente)
          </motion.button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Ventas Hoy</p>
              <p className="text-2xl font-bold text-gray-900">$12,450</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-white" />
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
              <p className="text-gray-600 text-sm font-medium">Facturas Pendientes</p>
              <p className="text-2xl font-bold text-gray-900">3</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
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
              <p className="text-gray-600 text-sm font-medium">Facturación Electrónica</p>
              <p className="text-2xl font-bold text-green-600">Activa</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-white" />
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
              <p className="text-gray-600 text-sm font-medium">Mes Actual</p>
              <p className="text-2xl font-bold text-gray-900">$89,750</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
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
                placeholder="Buscar ventas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Venta</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Facturación</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredSales.map((venta, index) => (
                <motion.tr
                  key={venta.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-medium text-sm">
                          {venta.id.split('-')[1]}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{venta.id}</div>
                        <div className="text-sm text-gray-500">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMetodoPagoColor(venta.metodoPago)}`}>
                            {venta.metodoPago}
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {venta.cliente}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {venta.fecha}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                    ${venta.total.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getEstadoColor(venta.estado)}`}>
                      {venta.estado}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      {venta.facturada ? (
                        <span className="flex items-center gap-1 text-green-600 text-sm">
                          <FileText className="w-4 h-4" />
                          Facturada
                        </span>
                      ) : (
                        <motion.button
                          onClick={() => handleEmitirFactura(venta.id)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm transition-colors font-medium"
                        >
                          <FileText className="w-4 h-4" />
                          Emitir Factura
                        </motion.button>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleViewSale(venta)} className="text-blue-600 hover:text-blue-900 p-1 rounded transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleEditSale(venta)} className="text-green-600 hover:text-green-900 p-1 rounded transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDeleteClick(venta)} className="text-red-600 hover:text-red-900 p-1 rounded transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <SaleModal
        isOpen={isSaleModalOpen}
        onClose={() => setIsSaleModalOpen(false)}
        sale={selectedSale || newSaleData} // Pass newSaleData if adding, else selectedSale
        mode={saleModalMode}
        onSave={handleSaveSale}
        products={mockProducts}
        clients={mockClients}
      />

      <ProductSelectionModal
        isOpen={isProductSelectionModalOpen}
        onClose={() => setIsProductSelectionModalOpen(false)}
        products={mockProducts}
        onAddProductsToCart={handleAddProductsToNewSale}
      />

      <ClientSelectionModal
        isOpen={isClientSelectionModalOpen}
        onClose={() => setIsClientSelectionModalOpen(false)}
        clients={mockClients}
        onSelectClient={handleSelectClientForNewSale}
        onAddClient={handleAddNewClient} // Pass the function to add new client
      />

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        itemName="venta"
      />
    </motion.div>
  );
};

export default Ventas;