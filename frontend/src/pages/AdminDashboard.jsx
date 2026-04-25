import { useState } from 'react';
import AdminRoute from '../components/AdminRoute';

function AdminDashboardContent() {
  const [activeTab, setActiveTab] = useState('products');

  return (
    <div className="min-h-screen bg-accent">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Manage products, orders, and users</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white border-b border-gray-300 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 flex gap-8">
          {['products', 'orders', 'users'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 px-2 font-semibold border-b-2 transition ${
                activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-md p-8">
          {activeTab === 'products' && (
            <div>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Products</h2>
                <button className="bg-primary text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition">
                  Add Product
                </button>
              </div>
              <p className="text-gray-600 text-center py-8">
                Product management coming soon...
              </p>
            </div>
          )}

          {activeTab === 'orders' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Orders</h2>
              <p className="text-gray-600 text-center py-8">
                Order management coming soon...
              </p>
            </div>
          )}

          {activeTab === 'users' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Users</h2>
              <p className="text-gray-600 text-center py-8">
                User management coming soon...
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <AdminRoute>
      <AdminDashboardContent />
    </AdminRoute>
  );
}
