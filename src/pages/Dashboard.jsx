import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, ShoppingCart, Users, Package, TrendingUp, AlertTriangle } from 'lucide-react';
import StatsCard from '../components/Dashboard/StatsCard';
import SalesChart from '../components/Dashboard/SalesChart';
import RecentSales from '../components/Dashboard/RecentSales';

const Dashboard = () => {
  const stats = [
    { title: 'Ventas del Mes', value: '$67,890', change: 12.5, icon: DollarSign, color: 'from-green-500 to-emerald-600' },
    { title: 'Órdenes Totales', value: '1,234', change: 8.2, icon: ShoppingCart, color: 'from-blue-500 to-blue-600' },
    { title: 'Clientes Activos', value: '892', change: 15.3, icon: Users, color: 'from-purple-500 to-purple-600' },
    { title: 'Productos', value: '456', change: -2.1, icon: Package, color: 'from-orange-500 to-orange-600' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Bienvenido de vuelta, aquí tienes un resumen de tu negocio</p>
        </div>
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-shadow"
          >
            <TrendingUp className="w-4 h-4" />
            Generar Reporte
          </motion.button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={stat.title} {...stat} index={index} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SalesChart />
        <RecentSales />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-2xl p-6"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center">
            <AlertTriangle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Productos con Stock Bajo</h3>
            <p className="text-gray-600">Hay 12 productos que necesitan reabastecimiento</p>
          </div>
          <button className="ml-auto px-4 py-2 bg-white text-orange-600 rounded-lg font-medium hover:bg-orange-50 transition-colors">
            Ver Detalles
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;