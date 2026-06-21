import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiUsers, FiBook, FiBarChart2, FiSettings,
  FiTrendingUp, FiAward, FiFileText 
} from 'react-icons/fi';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: FiBarChart2 },
    { id: 'users', label: 'Users', icon: FiUsers },
    { id: 'content', label: 'Content', icon: FiBook },
    { id: 'analytics', label: 'Analytics', icon: FiTrendingUp },
    { id: 'settings', label: 'Settings', icon: FiSettings },
  ];

  const stats = [
    { label: 'Total Users', value: '50,243', icon: FiUsers, color: 'from-blue-500 to-cyan-500' },
    { label: 'Active Sessions', value: '12,459', icon: FiTrendingUp, color: 'from-green-500 to-teal-500' },
    { label: 'Certificates Issued', value: '8,392', icon: FiAward, color: 'from-purple-500 to-pink-500' },
    { label: 'Content Items', value: '1,247', icon: FiFileText, color: 'from-orange-500 to-red-500' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 bg-gray-50 dark:bg-gray-900">
      <div className="container-custom">
        <h1 className="heading-2 mb-8">Admin Panel</h1>

        {/* Tabs */}
        <div className="flex space-x-1 border-b border-gray-200 dark:border-gray-700 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-primary-500 border-b-2 border-primary-500'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dashboard Content */}
        {activeTab === 'dashboard' && (
          <div>
            {/* Stats Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      {stat.label}
                    </p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">
                      {stat.value}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Placeholder for charts and tables */}
            <div className="card">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Recent Activity
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Admin dashboard content coming soon...
              </p>
            </div>
          </div>
        )}

        {/* Other tabs placeholder */}
        {activeTab !== 'dashboard' && (
          <div className="card text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">
              {tabs.find(t => t.id === activeTab)?.label} content coming soon...
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;