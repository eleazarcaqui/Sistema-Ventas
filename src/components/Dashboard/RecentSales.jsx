import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Eye, MoreHorizontal } from 'lucide-react';

const RecentSales = () => {
  const recentSales = [
    { id: 'V-001', client: 'María González', amount: 1250, status: 'Completada', date: '2025-01-15' },
    { id: 'V-002', client: 'Carlos Ruiz', amount: 890, status: 'Pendiente', date: '2025-01-15' },
    { id: 'V-003', client: 'Ana López', amount: 2100, status: 'Completada', date: '2025-01-14' },
    { id: 'V-004', client: 'Pedro Martín', amount: 750, status: 'Cancelada', date: '2025-01-14' },
    { id: 'V-005', client: 'Laura Silva', amount: 1680, status: 'Completada', date: '2025-01-13' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completada': return 'bg-green-100 text-green-800';
      case 'Pendiente': return 'bg-yellow-100 text-yellow-800';
      case 'Cancelada': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
            <ShoppingCart className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Ventas Recientes</h3>
            <p className="text-gray-500 text-sm">Últimas transacciones</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
          <Eye className="w-4 h-4" />
          <span className="text-sm font-medium">Ver todas</span>
        </button>
      </div>

      <div className="space-y-4">
        {recentSales.map((sale, index) => (
          <motion.div
            key={sale.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 + index * 0.1 }}
            className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold text-blue-600">{sale.id.split('-')[1]}</span>
              </div>
              <div>
                <p className="font-medium text-gray-900">{sale.client}</p>
                <p className="text-sm text-gray-500">{sale.date}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(sale.status)}`}>
                {sale.status}
              </span>
              <span className="font-bold text-gray-900">${sale.amount}</span>
              <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default RecentSales;