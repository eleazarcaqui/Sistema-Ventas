import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Calendar } from 'lucide-react';

const SalesChart = () => {
  const salesData = [
    { month: 'Ene', sales: 45000 },
    { month: 'Feb', sales: 52000 },
    { month: 'Mar', sales: 48000 },
    { month: 'Abr', sales: 61000 },
    { month: 'May', sales: 55000 },
    { month: 'Jun', sales: 67000 }
  ];

  const maxSales = Math.max(...salesData.map(d => d.sales));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Ventas Mensuales</h3>
            <p className="text-gray-500 text-sm">Últimos 6 meses</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
          <Calendar className="w-4 h-4" />
          <span className="text-sm">Este año</span>
        </button>
      </div>

      <div className="space-y-4">
        {salesData.map((data, index) => (
          <motion.div
            key={data.month}
            initial={{ width: 0 }}
            animate={{ width: `${(data.sales / maxSales) * 100}%` }}
            transition={{ delay: 0.6 + index * 0.1, duration: 0.8 }}
            className="flex items-center gap-4"
          >
            <span className="text-sm font-medium text-gray-600 w-8">{data.month}</span>
            <div className="flex-1 bg-gray-100 rounded-full h-3 relative overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
            </div>
            <span className="text-sm font-bold text-gray-900 w-16 text-right">
              ${data.sales.toLocaleString()}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default SalesChart;