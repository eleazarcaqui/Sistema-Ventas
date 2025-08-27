import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  UserCheck, 
  Truck, 
  Package, 
  ShoppingCart, 
  Warehouse, 
  FileText,
  Menu,
  X,
  TrendingUp
} from 'lucide-react';

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard', color: 'from-blue-500 to-blue-600' },
    { path: '/usuarios', icon: Users, label: 'Usuarios', color: 'from-purple-500 to-purple-600' },
    { path: '/clientes', icon: UserCheck, label: 'Clientes', color: 'from-green-500 to-green-600' },
    { path: '/proveedores', icon: Truck, label: 'Proveedores', color: 'from-orange-500 to-orange-600' },
    { path: '/productos', icon: Package, label: 'Productos', color: 'from-pink-500 to-pink-600' },
    { path: '/ventas', icon: ShoppingCart, label: 'Ventas', color: 'from-indigo-500 to-indigo-600' },
    { path: '/inventario', icon: Warehouse, label: 'Inventario', color: 'from-teal-500 to-teal-600' },
    { path: '/documentos', icon: FileText, label: 'Documentos', color: 'from-red-500 to-red-600' }
  ];

  return (
    <motion.div
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      className={`bg-white shadow-xl border-r border-gray-200 transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-72'
      } h-screen fixed left-0 top-0 z-50`}
    >
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">VentasPro</h1>
                <p className="text-xs text-gray-500">Sistema de Ventas</p>
              </div>
            </motion.div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isCollapsed ? <Menu className="w-5 h-5" /> : <X className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <nav className="p-4 space-y-2">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.path}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                  isActive
                    ? `bg-gradient-to-r ${item.color} text-white shadow-lg`
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && (
                <span className="font-medium">{item.label}</span>
              )}
            </NavLink>
          </motion.div>
        ))}
      </nav>
    </motion.div>
  );
};

export default Sidebar;