import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Download, Eye, FileText, Receipt, CreditCard, File, Edit, Trash2 } from 'lucide-react';
import DocumentModal from '../components/Modals/DocumentModal';
import DeleteConfirmationModal from '../components/Modals/DeleteConfirmationModal';

const Documentos = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [documents, setDocuments] = useState([
    { id: 'FAC-001', tipo: 'Factura', cliente: 'Empresa ABC S.A.', fecha: '2025-01-15', monto: 2450.00, estado: 'Enviada', formato: 'PDF' },
    { id: 'COT-002', tipo: 'Cotización', cliente: 'Comercial XYZ', fecha: '2025-01-15', monto: 1890.50, estado: 'Pendiente', formato: 'PDF' },
    { id: 'FAC-003', tipo: 'Factura', cliente: 'Distribuidora Norte', fecha: '2025-01-14', monto: 3200.75, estado: 'Pagada', formato: 'XML' },
    { id: 'REC-004', tipo: 'Recibo', cliente: 'Retail Sur', fecha: '2025-01-14', monto: 750.25, estado: 'Emitido', formato: 'PDF' },
    { id: 'FAC-005', tipo: 'Factura', cliente: 'Mayorista Premium', fecha: '2025-01-13', monto: 4680.00, estado: 'Enviada', formato: 'XML' }
  ]);

  // Mock data for clients for the DocumentModal
  const mockClients = [
    { id: 1, nombre: 'Empresa ABC S.A.', contacto: 'Roberto Silva', email: 'roberto@abc.com', telefono: '+1234567890', ciudad: 'Madrid', estado: 'Activo' },
    { id: 2, nombre: 'Comercial XYZ', contacto: 'Laura Mendez', email: 'laura@xyz.com', telefono: '+1234567891', ciudad: 'Barcelona', estado: 'Activo' },
    { id: 3, nombre: 'Distribuidora Norte', contacto: 'Miguel Torres', email: 'miguel@norte.com', telefono: '+1234567892', ciudad: 'Valencia', estado: 'Inactivo' },
    { id: 4, nombre: 'Retail Sur', contacto: 'Carmen Ruiz', email: 'carmen@sur.com', telefono: '+1234567893', ciudad: 'Sevilla', estado: 'Activo' },
    { id: 5, nombre: 'Mayorista Premium', contacto: 'Sofía Ruiz', email: 'sofia@premium.com', telefono: '+1234567893', ciudad: 'Sevilla', estado: 'Activo' }
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add', 'edit', 'view'
  const [selectedDocument, setSelectedDocument] = useState(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [documentToDelete, setDocumentToDelete] = useState(null);

  const handleAddDocument = () => {
    setSelectedDocument(null);
    setModalMode('add');
    setIsModalOpen(true);
  };

  const handleEditDocument = (doc) => {
    setSelectedDocument(doc);
    setModalMode('edit');
    setIsModalOpen(true);
  };

  const handleViewDocument = (doc) => {
    setSelectedDocument(doc);
    setModalMode('view');
    setIsModalOpen(true);
  };

  const handleDeleteClick = (doc) => {
    setDocumentToDelete(doc);
    setIsDeleteModalOpen(true);
  };

  const handleSaveDocument = (docData) => {
    if (modalMode === 'add') {
      setDocuments(prev => [...prev, docData]);
    } else if (modalMode === 'edit') {
      setDocuments(prev => prev.map(d => (d.id === selectedDocument.id ? { ...d, ...docData } : d)));
    }
  };

  const handleConfirmDelete = () => {
    setDocuments(prev => prev.filter(d => d.id !== documentToDelete.id));
    setIsDeleteModalOpen(false);
    setDocumentToDelete(null);
  };

  const getTipoIcon = (tipo) => {
    switch (tipo) {
      case 'Factura': return FileText;
      case 'Cotización': return File;
      case 'Recibo': return Receipt;
      case 'Nota de Crédito': return CreditCard;
      default: return FileText;
    }
  };

  const getTipoColor = (tipo) => {
    switch (tipo) {
      case 'Factura': return 'bg-blue-100 text-blue-800';
      case 'Cotización': return 'bg-purple-100 text-purple-800';
      case 'Recibo': return 'bg-green-100 text-green-800';
      case 'Nota de Crédito': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'Enviada': return 'bg-blue-100 text-blue-800';
      case 'Pagada': return 'bg-green-100 text-green-800';
      case 'Pendiente': return 'bg-yellow-100 text-yellow-800';
      case 'Emitido': return 'bg-gray-100 text-gray-800';
      case 'Anulada': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getFormatoColor = (formato) => {
    switch (formato) {
      case 'PDF': return 'bg-red-100 text-red-800';
      case 'XML': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredDocuments = documents.filter(doc =>
    doc.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.tipo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Documentos</h1>
          <p className="text-gray-600 mt-1">Administra facturas, cotizaciones y documentos fiscales</p>
        </div>
        <motion.button
          onClick={handleAddDocument}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-xl font-medium shadow-lg"
        >
          <FileText className="w-4 h-4" />
          Nuevo Documento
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
              <p className="text-gray-600 text-sm font-medium">Facturas Emitidas</p>
              <p className="text-2xl font-bold text-gray-900">156</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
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
              <p className="text-gray-600 text-sm font-medium">Pendientes</p>
              <p className="text-2xl font-bold text-yellow-600">8</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center">
              <File className="w-6 h-6 text-white" />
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
              <p className="text-2xl font-bold text-green-600">98%</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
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
              <p className="text-gray-600 text-sm font-medium">Total Facturado</p>
              <p className="text-2xl font-bold text-gray-900">$245K</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
              <Receipt className="w-6 h-6 text-white" />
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
                placeholder="Buscar documentos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Documento</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Monto</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Formato</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredDocuments.map((documento, index) => {
                const TipoIcon = getTipoIcon(documento.tipo);
                
                return (
                  <motion.tr
                    key={documento.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-pink-600 rounded-full flex items-center justify-center">
                          <TipoIcon className="w-5 h-5 text-white" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{documento.id}</div>
                          <div className="text-sm text-gray-500">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTipoColor(documento.tipo)}`}>
                              {documento.tipo}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {documento.cliente}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {documento.fecha}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                      ${documento.monto.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getEstadoColor(documento.estado)}`}>
                        {documento.estado}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getFormatoColor(documento.formato)}`}>
                        {documento.formato}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <button onClick={() => handleViewDocument(documento)} className="text-blue-600 hover:text-blue-900 p-1 rounded transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleEditDocument(documento)} className="text-green-600 hover:text-green-900 p-1 rounded transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDeleteClick(documento)} className="text-red-600 hover:text-red-900 p-1 rounded transition-colors">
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

      <DocumentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        document={selectedDocument}
        mode={modalMode}
        onSave={handleSaveDocument}
        clients={mockClients}
      />

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        itemName="documento"
      />
    </motion.div>
  );
};

export default Documentos;