import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Warehouse, Edit, Eye, PlusCircle, MinusCircle } from 'lucide-react';

const InventoryModal = ({ isOpen, onClose, item, mode, onSave, products = [] }) => {
  const [formData, setFormData] = useState({
    productoId: '',
    productoNombre: '',
    ubicacion: '',
    stockActual: '',
    stockMinimo: '',
    stockMaximo: '',
    ultimoMovimiento: new Date().toISOString().split('T')[0],
    tipoMovimiento: 'Entrada'
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (item && isOpen) {
      setFormData({
        productoId: item.productoId || '',
        productoNombre: item.producto || '',
        ubicacion: item.ubicacion || '',
        stockActual: item.stockActual !== undefined ? item.stockActual.toString() : '',
        stockMinimo: item.stockMinimo !== undefined ? item.stockMinimo.toString() : '',
        stockMaximo: item.stockMaximo !== undefined ? item.stockMaximo.toString() : '',
        ultimoMovimiento: item.ultimoMovimiento || new Date().toISOString().split('T')[0],
        tipoMovimiento: item.tipoMovimiento || 'Entrada'
      });
    } else if (isOpen) {
      // Reset form for new item
      setFormData({
        productoId: '',
        productoNombre: '',
        ubicacion: '',
        stockActual: '',
        stockMinimo: '',
        stockMaximo: '',
        ultimoMovimiento: new Date().toISOString().split('T')[0],
        tipoMovimiento: 'Entrada'
      });
    }
    setErrors({}); // Clear errors on modal open/item change
  }, [isOpen, item]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleProductChange = (e) => {
    const productId = e.target.value;
    const selectedProduct = products.find(p => p.id === parseInt(productId));
    setFormData(prev => ({
      ...prev,
      productoId: productId,
      productoNombre: selectedProduct ? selectedProduct.nombre : '',
      stockActual: selectedProduct ? selectedProduct.stock.toString() : '',
      stockMinimo: selectedProduct ? selectedProduct.stockMinimo.toString() : ''
    }));
    setErrors(prev => ({ ...prev, productoId: undefined }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.productoId) newErrors.productoId = 'El producto es obligatorio.';
    if (!formData.ubicacion.trim()) newErrors.ubicacion = 'La ubicación es obligatoria.';
    if (!formData.stockActual.trim() || isNaN(parseInt(formData.stockActual))) {
      newErrors.stockActual = 'El stock actual debe ser un número entero.';
    } else if (parseInt(formData.stockActual) < 0) {
      newErrors.stockActual = 'El stock actual no puede ser negativo.';
    }
    if (!formData.stockMinimo.trim() || isNaN(parseInt(formData.stockMinimo))) {
      newErrors.stockMinimo = 'El stock mínimo debe ser un número entero.';
    } else if (parseInt(formData.stockMinimo) < 0) {
      newErrors.stockMinimo = 'El stock mínimo no puede ser negativo.';
    }
    if (!formData.stockMaximo.trim() || isNaN(parseInt(formData.stockMaximo))) {
      newErrors.stockMaximo = 'El stock máximo debe ser un número entero.';
    } else if (parseInt(formData.stockMaximo) < 0) {
      newErrors.stockMaximo = 'El stock máximo no puede ser negativo.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSave({
        ...formData,
        stockActual: parseInt(formData.stockActual),
        stockMinimo: parseInt(formData.stockMinimo),
        stockMaximo: parseInt(formData.stockMaximo)
      });
      onClose();
    }
  };
  const [opcionSeleccionada, setOpcionSeleccionada] = useState('');

  const opciones = [
    { value: 'Miraflores', text: 'Miraflores' },
    { value: 'Barranca', text: 'Barranca' },
    { value: 'San Isidro', text: 'San Isidro' },
    { value: 'Comas', text: 'Comas' },
  ];

  const manejarCambio = (event) => {
    setOpcionSeleccionada(event.target.value);
  };
  const title = mode === 'add' ? 'Nuevo Registro de Inventario' : mode === 'edit' ? 'Editar Registro de Inventario' : 'Detalles de Inventario';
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
              <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="productoId" className="block text-sm font-medium text-gray-700 mb-1">Producto</label>
                <select
                  id="productoId"
                  name="productoId"
                  value={formData.productoId}
                  onChange={handleProductChange}
                  disabled={isViewMode || mode === 'edit'}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${errors.productoId ? 'border-red-500' : 'border-gray-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500'
                    } ${isViewMode || mode === 'edit' ? 'bg-gray-100' : 'bg-white'}`}
                >
                  <option value="">Seleccione un producto</option>
                  {products.map(product => (
                    <option key={product.id} value={product.id}>{product.nombre} ({product.codigo})</option>
                  ))}
                </select>
                {errors.productoId && <p className="text-red-500 text-xs mt-1">{errors.productoId}</p>}
              </div>

              <div>
                
                <select
                  id="ubicacion"
                  name="ubicacion"
                  value={formData.ubicacion}
                  onChange={handleChange}
                  disabled={isViewMode}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none
                 ${errors.ubicacion ? 'border-red-500' : 'border-gray-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500'}
                 ${isViewMode ? 'bg-gray-100' : 'bg-white'} `}
                >
                  <option value="">Seleccione su Ubicación</option>
                  {opciones.map((opcion) => (
                    <option key={opcion.value} value={opcion.value}>
                      {opcion.text}
                    </option>
                  ))}
                </select>
                {errors.ubicacion && (
                  <p className="text-red-500 text-xs mt-1">{errors.ubicacion}</p>
                )}

              </div>

              <div>
                <label htmlFor="stockActual" className="block text-sm font-medium text-gray-700 mb-1">Stock Actual</label>
                <input
                  type="number"
                  id="stockActual"
                  name="stockActual"
                  value={formData.stockActual}
                  onChange={handleChange}
                  readOnly={isViewMode}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${errors.stockActual ? 'border-red-500' : 'border-gray-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500'
                    } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                />
                {errors.stockActual && <p className="text-red-500 text-xs mt-1">{errors.stockActual}</p>}
              </div>

              <div>
                <label htmlFor="stockMinimo" className="block text-sm font-medium text-gray-700 mb-1">Stock Mínimo</label>
                <input
                  type="number"
                  id="stockMinimo"
                  name="stockMinimo"
                  value={formData.stockMinimo}
                  onChange={handleChange}
                  readOnly={isViewMode}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${errors.stockMinimo ? 'border-red-500' : 'border-gray-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500'
                    } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                />
                {errors.stockMinimo && <p className="text-red-500 text-xs mt-1">{errors.stockMinimo}</p>}
              </div>

              <div>
                <label htmlFor="stockMaximo" className="block text-sm font-medium text-gray-700 mb-1">Stock Máximo</label>
                <input
                  type="number"
                  id="stockMaximo"
                  name="stockMaximo"
                  value={formData.stockMaximo}
                  onChange={handleChange}
                  readOnly={isViewMode}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${errors.stockMaximo ? 'border-red-500' : 'border-gray-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500'
                    } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                />
                {errors.stockMaximo && <p className="text-red-500 text-xs mt-1">{errors.stockMaximo}</p>}
              </div>

              <div>
                <label htmlFor="ultimoMovimiento" className="block text-sm font-medium text-gray-700 mb-1">Último Movimiento</label>
                <input
                  type="date"
                  id="ultimoMovimiento"
                  name="ultimoMovimiento"
                  value={formData.ultimoMovimiento}
                  onChange={handleChange}
                  readOnly={isViewMode}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${errors.ultimoMovimiento ? 'border-red-500' : 'border-gray-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500'
                    } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                />
                {errors.ultimoMovimiento && <p className="text-red-500 text-xs mt-1">{errors.ultimoMovimiento}</p>}
              </div>

              <div>
                <label htmlFor="tipoMovimiento" className="block text-sm font-medium text-gray-700 mb-1">Tipo de Movimiento</label>
                <select
                  id="tipoMovimiento"
                  name="tipoMovimiento"
                  value={formData.tipoMovimiento}
                  onChange={handleChange}
                  disabled={isViewMode}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${errors.tipoMovimiento ? 'border-red-500' : 'border-gray-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500'
                    } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                >
                  <option value="Entrada">Entrada</option>
                  <option value="Salida">Salida</option>
                </select>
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
                    className="px-5 py-2 rounded-lg bg-gradient-to-r from-teal-500 to-cyan-600 text-white font-medium shadow-lg hover:shadow-xl transition-shadow"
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

export default InventoryModal;