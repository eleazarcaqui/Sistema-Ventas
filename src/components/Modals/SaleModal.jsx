import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Edit, Eye, FileText, PlusCircle, MinusCircle, Search, UserPlus } from 'lucide-react';
import ProductSelectionModal from './ProductSelectionModal';
import ClientSelectionModal from './ClientSelectionModal';

const SaleModal = ({ isOpen, onClose, sale, mode, onSave, products = [], clients = [] }) => {
  const [formData, setFormData] = useState({
    cliente: '',
    fecha: new Date().toISOString().split('T')[0],
    items: [],
    metodoPago: 'Tarjeta',
    estado: 'Pendiente',
    facturada: false,
    total: 0
  });
  const [errors, setErrors] = useState({});
  const [isProductSelectionModalOpen, setIsProductSelectionModalOpen] = useState(false);
  const [isClientSelectionModalOpen, setIsClientSelectionModalOpen] = useState(false);

  useEffect(() => {
    if (sale && isOpen) {
      setFormData({
        cliente: sale.cliente || '',
        fecha: sale.fecha || new Date().toISOString().split('T')[0],
        items: sale.items || [],
        metodoPago: sale.metodoPago || 'Tarjeta',
        estado: sale.estado || 'Pendiente',
        facturada: sale.facturada || false,
        total: sale.total || 0
      });
    } else if (isOpen) {
      // Reset form for new sale
      setFormData({
        cliente: '',
        fecha: new Date().toISOString().split('T')[0],
        items: [],
        metodoPago: 'Tarjeta',
        estado: 'Pendiente',
        facturada: false,
        total: 0
      });
    }
    setErrors({}); // Clear errors on modal open/sale change
  }, [isOpen, sale]);

  useEffect(() => {
    const newTotal = formData.items.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    setFormData(prev => ({ ...prev, total: newTotal }));
  }, [formData.items]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index] = { ...newItems[index], [field]: value };
    if (field === 'productoId') {
      const selectedProduct = products.find(p => p.id === parseInt(value));
      if (selectedProduct) {
        newItems[index].precio = selectedProduct.precio;
        newItems[index].nombre = selectedProduct.nombre;
      }
    }
    setFormData(prev => ({ ...prev, items: newItems }));
  };

  const handleAddItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { productoId: '', nombre: '', cantidad: 1, precio: 0 }]
    }));
  };

  const handleRemoveItem = (index) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index)
    }));
  };

  const handleAddProductsFromSelection = (selectedItems) => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, ...selectedItems]
    }));
  };

  const handleSelectClient = (client) => {
    setFormData(prev => ({
      ...prev,
      cliente: client.nombre
    }));
    setIsClientSelectionModalOpen(false);
  };

  const handleAddNewClient = (newClientData) => {
    // This function should ideally add the new client to the global mockClients state
    // For now, we'll just select it for this sale
    setFormData(prev => ({
      ...prev,
      cliente: newClientData.nombre
    }));
    setIsClientSelectionModalOpen(false);
    // In a real app, you'd also update the `clients` prop passed to this modal
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.cliente.trim()) newErrors.cliente = 'El cliente es obligatorio.';
    if (formData.items.length === 0) {
      newErrors.items = 'Debe agregar al menos un producto.';
    } else {
      formData.items.forEach((item, index) => {
        if (!item.productoId) newErrors[`item-${index}-productoId`] = 'Seleccione un producto.';
        if (item.cantidad <= 0) newErrors[`item-${index}-cantidad`] = 'La cantidad debe ser mayor que cero.';
      });
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSave(formData);
      onClose();
    }
  };

  const title = mode === 'add' ? 'Nueva Venta' : mode === 'edit' ? 'Editar Venta' : 'Detalles de Venta';
  const Icon = mode === 'add' ? ShoppingCart : mode === 'edit' ? Edit : Eye;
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
            className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-2xl relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="cliente" className="block text-sm font-medium text-gray-700 mb-1">Cliente</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    id="cliente"
                    name="cliente"
                    value={formData.cliente}
                    readOnly
                    className={`flex-1 px-4 py-2 border rounded-lg focus:outline-none ${
                      errors.cliente ? 'border-red-500' : 'border-gray-300'
                    } bg-gray-100`}
                  />
                  {!isViewMode && (
                    <motion.button
                      type="button"
                      onClick={() => setIsClientSelectionModalOpen(true)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition-colors flex items-center gap-2"
                    >
                      <Search className="w-4 h-4" />
                      Buscar/Agregar
                    </motion.button>
                  )}
                </div>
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
                    errors.fecha ? 'border-red-500' : 'border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
                  } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                />
                {errors.fecha && <p className="text-red-500 text-xs mt-1">{errors.fecha}</p>}
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-800">Productos</h3>
                  {!isViewMode && (
                    <motion.button
                      type="button"
                      onClick={() => setIsProductSelectionModalOpen(true)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg shadow-md hover:bg-purple-600 transition-colors"
                    >
                      <PlusCircle className="w-4 h-4" />
                      Añadir desde Catálogo
                    </motion.button>
                  )}
                </div>
                {formData.items.length === 0 && !isViewMode && (
                  <p className="text-gray-500 text-sm">Aún no hay productos en esta venta. ¡Añade algunos!</p>
                )}
                {formData.items.map((item, index) => (
                  <div key={index} className="flex flex-col sm:flex-row gap-3 items-end p-3 border border-gray-200 rounded-lg bg-gray-50">
                    <div className="flex-1 w-full">
                      <label htmlFor={`producto-${index}`} className="block text-sm font-medium text-gray-700 mb-1">Producto</label>
                      <input
                        type="text"
                        value={item.nombre}
                        readOnly
                        className="w-full px-4 py-2 border rounded-lg bg-gray-100 text-gray-700 focus:outline-none"
                      />
                    </div>
                    <div className="w-full sm:w-24">
                      <label htmlFor={`cantidad-${index}`} className="block text-sm font-medium text-gray-700 mb-1">Cantidad</label>
                      <input
                        type="number"
                        id={`cantidad-${index}`}
                        value={item.cantidad}
                        onChange={(e) => handleItemChange(index, 'cantidad', parseInt(e.target.value) || 0)}
                        readOnly={isViewMode}
                        min="1"
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                          errors[`item-${index}-cantidad`] ? 'border-red-500' : 'border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
                        } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                      />
                      {errors[`item-${index}-cantidad`] && <p className="text-red-500 text-xs mt-1">{errors[`item-${index}-cantidad`]}</p>}
                    </div>
                    <div className="w-full sm:w-24">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Precio Unit.</label>
                      <input
                        type="text"
                        value={item.precio.toFixed(2)}
                        readOnly
                        className="w-full px-4 py-2 border rounded-lg bg-gray-100 text-gray-700 focus:outline-none"
                      />
                    </div>
                    <div className="w-full sm:w-24">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Subtotal</label>
                      <input
                        type="text"
                        value={(item.precio * item.cantidad).toFixed(2)}
                        readOnly
                        className="w-full px-4 py-2 border rounded-lg bg-gray-100 text-gray-700 focus:outline-none"
                      />
                    </div>
                    {!isViewMode && (
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(index)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
                      >
                        <MinusCircle className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}
                {errors.items && <p className="text-red-500 text-xs mt-1">{errors.items}</p>}
              </div>

              <div className="flex justify-end text-xl font-bold text-gray-900 mt-6">
                Total: ${formData.total.toFixed(2)}
              </div>

              <div>
                <label htmlFor="metodoPago" className="block text-sm font-medium text-gray-700 mb-1">Método de Pago</label>
                <select
                  id="metodoPago"
                  name="metodoPago"
                  value={formData.metodoPago}
                  onChange={handleChange}
                  disabled={isViewMode}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                    errors.metodoPago ? 'border-red-500' : 'border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
                  } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                >
                  <option value="Tarjeta">Tarjeta</option>
                  <option value="Transferencia">Transferencia</option>
                  <option value="Efectivo">Efectivo</option>
                  <option value="Efectivo">Yape</option>
                </select>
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
                    errors.estado ? 'border-red-500' : 'border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
                  } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                >
                  <option value="Pendiente">Pendiente</option>
                  <option value="Completada">Completada</option>
                  <option value="Cancelada">Cancelada</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="facturada"
                  name="facturada"
                  checked={formData.facturada}
                  onChange={handleChange}
                  disabled={isViewMode}
                  className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                />
                <label htmlFor="facturada" className="text-sm font-medium text-gray-700">Facturada Electrónicamente</label>
              </div>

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
                    className="px-5 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-lg hover:shadow-xl transition-shadow"
                  >
                    Guardar
                  </motion.button>
                </div>
              )}
            </form>
          </motion.div>

          <ProductSelectionModal
            isOpen={isProductSelectionModalOpen}
            onClose={() => setIsProductSelectionModalOpen(false)}
            products={products}
            onAddProductsToCart={handleAddProductsFromSelection}
          />

          <ClientSelectionModal
            isOpen={isClientSelectionModalOpen}
            onClose={() => setIsClientSelectionModalOpen(false)}
            clients={clients}
            onSelectClient={handleSelectClient}
            onAddClient={handleAddNewClient} // Pass the function to add new client
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SaleModal;