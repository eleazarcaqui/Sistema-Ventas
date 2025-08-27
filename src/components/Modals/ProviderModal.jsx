import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Truck, Edit, Eye } from 'lucide-react';

const ProviderModal = ({ isOpen, onClose, provider, mode, onSave }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    contacto: '',
    email: '',
    telefono: '',
    direccion: '',
    categoria: 'Electrónicos',
    estado: 'Activo'
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (provider && isOpen) {
      setFormData({
        nombre: provider.nombre || '',
        contacto: provider.contacto || '',
        email: provider.email || '',
        telefono: provider.telefono || '',
        direccion: provider.direccion || '',
        categoria: provider.categoria || 'Electrónicos',
        estado: provider.estado || 'Activo'
      });
    } else if (isOpen) {
      // Reset form for new provider
      setFormData({
        nombre: '',
        contacto: '',
        email: '',
        telefono: '',
        direccion: '',
        categoria: 'Electrónicos',
        estado: 'Activo'
      });
    }
    setErrors({}); // Clear errors on modal open/provider change
  }, [isOpen, provider]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre del proveedor es obligatorio.';
    if (!formData.contacto.trim()) newErrors.contacto = 'El nombre de contacto es obligatorio.';
    if (!formData.email.trim()) {
      newErrors.email = 'El email es obligatorio.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El email no es válido.';
    }
    if (!formData.telefono.trim()) newErrors.telefono = 'El teléfono es obligatorio.';
    if (!formData.direccion.trim()) newErrors.direccion = 'La dirección es obligatoria.';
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

  const title = mode === 'add' ? 'Nuevo Proveedor' : mode === 'edit' ? 'Editar Proveedor' : 'Detalles del Proveedor';
  const Icon = mode === 'add' ? Truck : mode === 'edit' ? Edit : Eye;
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
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-1">Nombre del Proveedor</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  readOnly={isViewMode}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                    errors.nombre ? 'border-red-500' : 'border-gray-300 focus:border-orange-500 focus:ring-1 focus:ring-orange-500'
                  } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                />
                {errors.nombre && <p className="text-red-500 text-xs mt-1">{errors.nombre}</p>}
              </div>

              <div>
                <label htmlFor="contacto" className="block text-sm font-medium text-gray-700 mb-1">Contacto Principal</label>
                <input
                  type="text"
                  id="contacto"
                  name="contacto"
                  value={formData.contacto}
                  onChange={handleChange}
                  readOnly={isViewMode}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                    errors.contacto ? 'border-red-500' : 'border-gray-300 focus:border-orange-500 focus:ring-1 focus:ring-orange-500'
                  } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                />
                {errors.contacto && <p className="text-red-500 text-xs mt-1">{errors.contacto}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  readOnly={isViewMode}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                    errors.email ? 'border-red-500' : 'border-gray-300 focus:border-orange-500 focus:ring-1 focus:ring-orange-500'
                  } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="telefono" className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                <input
                  type="text"
                  id="telefono"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  readOnly={isViewMode}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                    errors.telefono ? 'border-red-500' : 'border-gray-300 focus:border-orange-500 focus:ring-1 focus:ring-orange-500'
                  } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                />
                {errors.telefono && <p className="text-red-500 text-xs mt-1">{errors.telefono}</p>}
              </div>

              <div>
                <label htmlFor="direccion" className="block text-sm font-medium text-gray-700 mb-1">Dirección</label>
                <input
                  type="text"
                  id="direccion"
                  name="direccion"
                  value={formData.direccion}
                  onChange={handleChange}
                  readOnly={isViewMode}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                    errors.direccion ? 'border-red-500' : 'border-gray-300 focus:border-orange-500 focus:ring-1 focus:ring-orange-500'
                  } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                />
                {errors.direccion && <p className="text-red-500 text-xs mt-1">{errors.direccion}</p>}
              </div>

              <div>
                <label htmlFor="categoria" className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
                <select
                  id="categoria"
                  name="categoria"
                  value={formData.categoria}
                  onChange={handleChange}
                  disabled={isViewMode}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                    errors.categoria ? 'border-red-500' : 'border-gray-300 focus:border-orange-500 focus:ring-1 focus:ring-orange-500'
                  } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                >
                  <option value="Electrónicos">Electrónicos</option>
                  <option value="Textil">Textil</option>
                  <option value="Alimentación">Alimentación</option>
                  <option value="Hogar">Hogar</option>
                  <option value="Oficina">Oficina</option>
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
                    errors.estado ? 'border-red-500' : 'border-gray-300 focus:border-orange-500 focus:ring-1 focus:ring-orange-500'
                  } ${isViewMode ? 'bg-gray-100' : 'bg-white'}`}
                >
                  <option value="Activo">Activo</option>
                  <option value="Inactivo">Inactivo</option>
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
                    className="px-5 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-red-600 text-white font-medium shadow-lg hover:shadow-xl transition-shadow"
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

export default ProviderModal;