import React, { useState } from 'react';
import { FiHome, FiShoppingCart, FiBox, FiBarChart2, FiMessageSquare, FiLink } from 'react-icons/fi';

const Sidebar = ({ activeSection, setActiveSection }) => {
  const [collapsed, setCollapsed] = useState(false);
  
  const menuItems = [
    { id: 'dashboard', icon: <FiHome size={20} />, label: 'Dashboard' },
    { id: 'orders', icon: <FiShoppingCart size={20} />, label: 'Orders' },
    { id: 'products', icon: <FiBox size={20} />, label: 'Products' },
    { id: 'analytics', icon: <FiBarChart2 size={20} />, label: 'Analytics' },
    { id: 'messages', icon: <FiMessageSquare size={20} />, label: 'Messages' },
  ];
  
  const integrations = [
    { id: 'jira', label: 'Jira' },
    { id: 'slack', label: 'Slack' },
    { id: 'intercom', label: 'Intercom' },
  ];

  return (
    <div className={`bg-white h-screen shadow-lg flex flex-col transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>
      {/* Logo */}
      <div className="p-4 flex items-center">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary-500 text-white font-bold text-xl">F</div>
        {!collapsed && <span className="ml-3 font-bold text-xl">flex</span>}
      </div>
      
      {/* Main Menu */}
      <div className="flex-1 py-6 overflow-y-auto">
        <div className="px-4 mb-2">
          {!collapsed && <p className="text-gray-400 text-xs uppercase font-semibold tracking-wider">Menu</p>}
        </div>
        <nav>
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`flex items-center w-full px-4 py-3 mb-1 transition-colors ${activeSection === item.id ? 'text-primary-600 bg-primary-50' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <span className="flex items-center justify-center">{item.icon}</span>
              {!collapsed && <span className="ml-3 font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>
        
        {/* Integrations */}
        <div className="mt-8">
          <div className="px-4 mb-2">
            {!collapsed && <p className="text-gray-400 text-xs uppercase font-semibold tracking-wider">Integrations</p>}
          </div>
          <nav>
            {integrations.map((item) => (
              <button
                key={item.id}
                className="flex items-center w-full px-4 py-3 mb-1 text-gray-600 hover:bg-gray-50 transition-colors"
              >
                <span className="flex items-center justify-center"><FiLink size={18} /></span>
                {!collapsed && <span className="ml-3">{item.label}</span>}
              </button>
            ))}
          </nav>
        </div>
      </div>
      
      {/* Collapse Button */}
      <div className="p-4 border-t border-gray-100">
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center w-full p-2 text-gray-500 hover:bg-gray-50 rounded-lg transition-colors"
        >
          {collapsed ? 
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="13 17 18 12 13 7"></polyline>
              <polyline points="6 17 11 12 6 7"></polyline>
            </svg>
            : 
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="11 17 6 12 11 7"></polyline>
              <polyline points="18 17 13 12 18 7"></polyline>
            </svg>
          }
        </button>
      </div>
    </div>
  );
};

export default Sidebar;