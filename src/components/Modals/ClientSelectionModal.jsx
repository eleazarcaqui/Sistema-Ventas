import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, UserPlus, UserCheck } from 'lucide-react';
import ClientModal from './ClientModal'; // Re-use the ClientModal for adding new clients

const ClientSelectionModal = ({ isOpen, onClose, clients, onSelectClient, onAddClient }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddClientModalOpen, setIsAddClientModalOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setSearchTerm('');
    }
  }, [isOpen]);

  const filteredClients = clients.filter(client =>
    client.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.contacto.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (client) => {
    onSelectClient(client);
    onClose();
  };

  const handleSaveNewClient = (newClientData) => {
    onAddClient(newClientData); // This function should add the new client to your main state
    setIsAddClientModalOpen(false);
  };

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
            className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-2xl relative max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                  <UserCheck className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Seleccionar Cliente</h2>
              </div>
              <motion.button
                onClick={() => setIsAddClientModalOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-medium shadow-lg"
              >
                <UserPlus className="w-4 h-4" />
                Nuevo Cliente
              </motion.button>
            </div>

            <div className="relative mb-4">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar cliente por nombre, contacto o email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="flex-1 overflow-y-auto pr-2 -mr-2">
              <div className="space-y-3">
                {filteredClients.length > 0 ? (
                  filteredClients.map(client => (
                    <motion.div
                      key={client.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-center justify-between cursor-pointer hover:bg-gray-100 transition-colors"
                      onClick={() => handleSelect(client)}
                    >
                      <div>
                        <h3 className="font-semibold text-gray-900">{client.nombre}</h3>
                        <p className="text-sm text-gray-600">{client.contacto} - {client.email}</p>
                        <p className="text-sm text-gray-600">{client.telefono} | {client.ciudad}</p>
                      </div>
                      <div className="text-green-600">
                        <UserCheck className="w-6 h-6" />
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <p className="text-gray-600 text-center py-8">No se encontraron clientes.</p>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6 border-t pt-4 border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cerrar
              </button>
            </div>
          </motion.div>

          <ClientModal
            isOpen={isAddClientModalOpen}
            onClose={() => setIsAddClientModalOpen(false)}
            mode="add"
            onSave={handleSaveNewClient}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ClientSelectionModal;