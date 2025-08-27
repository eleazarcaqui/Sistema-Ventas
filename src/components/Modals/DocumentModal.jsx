import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, Edit, Eye, PlusCircle, Send, Mail, MessageSquare } from 'lucide-react';

const DocumentModal = ({ isOpen, onClose, document: doc, mode, onSave, clients = [] }) => {
  const [formData, setFormData] = useState({
    id: '',
    tipo: 'Factura',
    cliente: '',
    fecha: new Date().toISOString().split('T')[0],
    monto: '',
    estado: 'Enviada',
    formato: 'PDF'
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (doc && isOpen) {
      setFormData({
        id: doc.id || '',
        tipo: doc.tipo || 'Factura',
        cliente: doc.cliente || '',
        fecha: doc.fecha || new Date().toISOString().split('T')[0],
        monto: doc.monto !== undefined ? doc.monto.toString() : '',
        estado: doc.estado || 'Enviada',
        formato: doc.formato || 'PDF'
      });
    } else if (isOpen) {
      // Reset form for new document
      setFormData({
        id: '',
        tipo: 'Factura',
        cliente: '',
        fecha: new Date().toISOString().split('T')[0],
        monto: '',
        estado: 'Enviada',
        formato: 'PDF'
      });
    }
    setErrors({}); // Clear errors on modal open/document change
  }, [isOpen, doc]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.id.trim()) newErrors.id = 'El ID del documento es obligatorio.';
    if (!formData.cliente.trim()) newErrors.cliente = 'El cliente es obligatorio.';
    if (!formData.monto.trim() || isNaN(parseFloat(formData.monto))) {
      newErrors.monto = 'El monto debe ser un número válido.';
    } else if (parseFloat(formData.monto) <= 0) {
      newErrors.monto = 'El monto debe ser mayor que cero.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSave({
        ...formData,
        monto: parseFloat(formData.monto)
      });
      onClose();
    }
  };

  const handlePreview = () => {
    alert(`Previsualizando documento ${formData.id} (${formData.formato})... (Esto abriría una vista previa real)`);
    // In a real application, this would open a new tab/modal with the document preview
  };

  const handleSendEmail = () => {
    const clientEmail = clients.find(c => c.nombre === formData.cliente)?.email;
    if (clientEmail) {
      alert(`Enviando documento ${formData.id} a ${clientEmail} por correo electrónico...`);
      // In a real application, this would trigger an email sending service
    } else {
      alert('No se encontró el email del cliente para enviar el documento.');
    }
  };

  const handleSendWhatsApp = () => {
    const clientPhone = clients.find(c => c.nombre === formData.cliente)?.telefono;
    if (clientPhone) {
      alert(`Enviando documento ${formData.id} a ${clientPhone} por WhatsApp...`);
      // In a real application, this would open WhatsApp or trigger a WhatsApp API message
    } else {
      alert('No se encontró el teléfono del cliente para enviar el documento por WhatsApp.');
    }
  };

  const title = mode === 'add' ? 'Nuevo Documento' : mode === 'edit' ? 'Editar Documento' : 'Detalles del Documento';
  const Icon = mode === 'add' ? PlusCircle : mode === 'edit' ? Edit : Eye;
  const isViewMode = mode === 'view';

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
            className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-600 rounded-xl flex items-center justify-center">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="id" className="block text-sm font-medium text-gray-700 mb-1">ID Documento</label>
                <input
                  type="text"
                  id="id"
                  name="id"
                  value={formData.id}
                  onChange={handleChange}
                  readOnly={isViewMode || mode === 'edit'} // ID is usually not editable
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                    errors.id ? 'border-red-500' : 'border-gray-300 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                  } ${isViewMode || mode === 'edit' ? 'bg-gray-100' : 'bg-white'}`}
                />
                {errors.id && <p className="text-red-500 text-xs mt-1">{errors.id}</p>}
              </div>

              <div>
                <label htmlFor="tipo" className="block text-sm font-medium text-gray-700 mb-1">Tipo de Documento</label>
                <select
                  id="tipo"
                  name="tipo"
                  value={formData.tipo}
                  onChange={handleChange}
                  disabled={isViewMode}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                    errors.tipo ? 'border-red-500' : 'border-gray-300 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                  } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                >
                  <option value="Factura">Factura</option>
                  <option value="Cotización">Cotización</option>
                  <option value="Recibo">Recibo</option>
                  <option value="Nota de Crédito">Nota de Crédito</option>
                </select>
              </div>

              <div>
                <label htmlFor="cliente" className="block text-sm font-medium text-gray-700 mb-1">Cliente</label>
                <select
                  id="cliente"
                  name="cliente"
                  value={formData.cliente}
                  onChange={handleChange}
                  disabled={isViewMode}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                    errors.cliente ? 'border-red-500' : 'border-gray-300 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                  } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                >
                  <option value="">Seleccione un cliente</option>
                  {clients.map(client => (
                    <option key={client.id} value={client.nombre}>{client.nombre}</option>
                  ))}
                </select>
                {errors.cliente && <p className="text-red-500 text-xs mt-1">{errors.cliente}</p>}
              </div>

              <div>
                <label htmlFor="fecha" className="block text-sm font-medium text-gray-700 mb-1">Fecha</label>
                <input
                  type="date"
                  id="fecha"
                  name="fecha"
                  value={formData.fecha}
                  onChange={handleChange}
                  readOnly={isViewMode}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                    errors.fecha ? 'border-red-500' : 'border-gray-300 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                  } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                />
                {errors.fecha && <p className="text-red-500 text-xs mt-1">{errors.fecha}</p>}
              </div>

              <div>
                <label htmlFor="monto" className="block text-sm font-medium text-gray-700 mb-1">Monto</label>
                <input
                  type="number"
                  id="monto"
                  name="monto"
                  value={formData.monto}
                  onChange={handleChange}
                  readOnly={isViewMode}
                  step="0.01"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                    errors.monto ? 'border-red-500' : 'border-gray-300 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                  } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                />
                {errors.monto && <p className="text-red-500 text-xs mt-1">{errors.monto}</p>}
              </div>

              <div>
                <label htmlFor="estado" className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                <select
                  id="estado"
                  name="estado"
                  value={formData.estado}
                  onChange={handleChange}
                  disabled={isViewMode}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                    errors.estado ? 'border-red-500' : 'border-gray-300 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                  } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                >
                  <option value="Enviada">Enviada</option>
                  <option value="Pagada">Pagada</option>
                  <option value="Pendiente">Pendiente</option>
                  <option value="Anulada">Anulada</option>
                  <option value="Emitido">Emitido</option>
                </select>
              </div>

              <div>
                <label htmlFor="formato" className="block text-sm font-medium text-gray-700 mb-1">Formato</label>
                <select
                  id="formato"
                  name="formato"
                  value={formData.formato}
                  onChange={handleChange}
                  disabled={isViewMode}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                    errors.formato ? 'border-red-500' : 'border-gray-300 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                  } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                >
                  <option value="PDF">PDF</option>
                  <option value="XML">XML</option>
                </select>
              </div>

              {isViewMode && (
                <div className="flex flex-col gap-3 mt-6 border-t pt-4 border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-800">Acciones del Documento</h3>
                  <motion.button
                    type="button"
                    onClick={handlePreview}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-2 px-5 py-2 rounded-lg bg-blue-500 text-white font-medium shadow-md hover:bg-blue-600 transition-colors"
                  >
                    <Eye className="w-5 h-5" />
                    Previsualizar Documento
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={handleSendEmail}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-2 px-5 py-2 rounded-lg bg-purple-500 text-white font-medium shadow-md hover:bg-purple-600 transition-colors"
                  >
                    <Mail className="w-5 h-5" />
                    Enviar por Correo
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={handleSendWhatsApp}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-2 px-5 py-2 rounded-lg bg-green-500 text-white font-medium shadow-md hover:bg-green-600 transition-colors"
                  >
                    <MessageSquare className="w-5 h-5" />
                    Enviar por WhatsApp
                  </motion.button>
                </div>
              )}

              {!isViewMode && (
                <div className="flex justify-end gap-3 mt-6">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-5 py-2 rounded-lg bg-gradient-to-r from-red-500 to-pink-600 text-white font-medium shadow-lg hover:shadow-xl transition-shadow"
                  >
                    Guardar
                  </motion.button>
                </div>
              )}
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DocumentModal;