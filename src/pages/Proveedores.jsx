import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Edit, Trash2, Eye, Truck, Phone, Mail, MapPin } from 'lucide-react';
import ProviderModal from '../components/Modals/ProviderModal';
import DeleteConfirmationModal from '../components/Modals/DeleteConfirmationModal';

const Proveedores = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [providers, setProviders] = useState([
    { id: 1, nombre: 'Suministros Globales S.L.', contacto: 'Antonio García', email: 'antonio@globales.com', telefono: '+1234567890', direccion: 'Calle Mayor 123, Madrid', categoria: 'Electrónicos', estado: 'Activo' },
    { id: 2, nombre: 'Distribuciones Rápidas', contacto: 'Isabel Moreno', email: 'isabel@rapidas.com', telefono: '+1234567891', direccion: 'Av. Libertad 456, Barcelona', categoria: 'Textil', estado: 'Activo' },
    { id: 3, nombre: 'Importadora del Este', contacto: 'Fernando López', email: 'fernando@este.com', telefono: '+1234567892', direccion: 'Plaza Central 789, Valencia', categoria: 'Alimentación', estado: 'Inactivo' },
    { id: 4, nombre: 'Mayorista Premium', contacto: 'Sofía Ruiz', email: 'sofia@premium.com', telefono: '+1234567893', direccion: 'Polígono Industrial 321, Sevilla', categoria: 'Hogar', estado: 'Activo' }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add', 'edit', 'view'
  const [selectedProvider, setSelectedProvider] = useState(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [providerToDelete, setProviderToDelete] = useState(null);

  const handleAddProvider = () => {
    setSelectedProvider(null);
    setModalMode('add');
    setIsModalOpen(true);
  };

  const handleEditProvider = (provider) => {
    setSelectedProvider(provider);
    setModalMode('edit');
    setIsModalOpen(true);
  };

  const handleViewProvider = (provider) => {
    setSelectedProvider(provider);
    setModalMode('view');
    setIsModalOpen(true);
  };

  const handleDeleteClick = (provider) => {
    setProviderToDelete(provider);
    setIsDeleteModalOpen(true);
  };

  const handleSaveProvider = (providerData) => {
    if (modalMode === 'add') {
      setProviders(prev => [...prev, { ...providerData, id: prev.length + 1 }]);
    } else if (modalMode === 'edit') {
      setProviders(prev => prev.map(p => (p.id === selectedProvider.id ? { ...p, ...providerData } : p)));
    }
  };

  const handleConfirmDelete = () => {
    setProviders(prev => prev.filter(p => p.id !== providerToDelete.id));
    setIsDeleteModalOpen(false);
    setProviderToDelete(null);
  };

  const getCategoriaColor = (categoria) => {
    switch (categoria) {
      case 'Electrónicos': return 'bg-blue-100 text-blue-800';
      case 'Textil': return 'bg-purple-100 text-purple-800';
      case 'Alimentación': return 'bg-green-100 text-green-800';
      case 'Hogar': return 'bg-orange-100 text-orange-800';
      case 'Oficina': return 'bg-cyan-100 text-cyan-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEstadoColor = (estado) => {
    return estado === 'Activo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  const filteredProviders = providers.filter(provider =>
    provider.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    provider.contacto.toLowerCase().includes(searchTerm.toLowerCase()) ||
    provider.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    provider.categoria.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Proveedores</h1>
          <p className="text-gray-600 mt-1">Administra tu red de proveedores</p>
        </div>
        <motion.button
          onClick={handleAddProvider}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-medium shadow-lg"
        >
          <Truck className="w-4 h-4" />
          Nuevo Proveedor
        </motion.button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar proveedores..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Proveedor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contacto</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Categoría</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProviders.map((proveedor, index) => (
                <motion.tr
                  key={proveedor.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center">
                        <Truck className="w-5 h-5 text-white" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{proveedor.nombre}</div>
                        <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                          <MapPin className="w-3 h-3" />
                          {proveedor.direccion}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{proveedor.contacto}</div>
                    <div className="flex items-center gap-4 mt-1">
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Mail className="w-3 h-3" />
                        {proveedor.email}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Phone className="w-3 h-3" />
                        {proveedor.telefono}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoriaColor(proveedor.categoria)}`}>
                      {proveedor.categoria}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getEstadoColor(proveedor.estado)}`}>
                      {proveedor.estado}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleViewProvider(proveedor)} className="text-blue-600 hover:text-blue-900 p-1 rounded transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleEditProvider(proveedor)} className="text-green-600 hover:text-green-900 p-1 rounded transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDeleteClick(proveedor)} className="text-red-600 hover:text-red-900 p-1 rounded transition-colors">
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

      <ProviderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        provider={selectedProvider}
        mode={modalMode}
        onSave={handleSaveProvider}
      />

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        itemName="proveedor"
      />
    </motion.div>
  );
};

export default Proveedores;