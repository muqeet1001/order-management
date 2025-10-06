import React from 'react';
import logo from '../logo (2).png';

const Header = ({ orderType, setOrderType }) => {
  const orderTypes = [
    'Dine-in',
    'Takeaway',
    'Online'
  ];

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm py-4 px-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <img src={logo} alt="PARK N EAT Logo" className="h-10 mr-3" />
          <h1 className="text-xl font-bold text-primary-600">PARK N EAT</h1>
        </div>
        <div className="flex items-center space-x-2">
          <label className="text-gray-600 font-medium text-sm">Order Type:</label>
          <select 
            value={orderType} 
            onChange={(e) => setOrderType(e.target.value)}
            className="select-field min-w-[150px] text-sm"
          >
            {orderTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
};

export default Header;