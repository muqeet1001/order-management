import React from 'react';

const TableGrid = ({ selectedTable, setSelectedTable, orders }) => {
  // Create an array of 15 tables
  const tables = Array.from({ length: 15 }, (_, i) => i + 1);

  // Check if a table has an active order
  const hasOrder = (tableNumber) => {
    return orders.length > 0 && selectedTable === tableNumber;
  };

  return (
    <div className="card mb-6">
      <h2 className="text-xl font-bold text-primary-700 mb-4">Select Table</h2>
      
      <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-5 lg:grid-cols-5 gap-3">
        {tables.map(table => (
          <button
            key={table}
            onClick={() => setSelectedTable(table)}
            className={`
              py-3 rounded-lg text-center transition-all duration-200
              ${selectedTable === table ? 'bg-primary-500 text-white shadow-md transform scale-105' : ''}
              ${hasOrder(table) ? 'bg-green-500 text-white shadow-md' : ''}
              ${!selectedTable && !hasOrder(table) ? 'bg-white hover:bg-gray-100 text-gray-800 border border-gray-200 hover:border-primary-200 hover:shadow-sm' : ''}
            `}
          >
            Table {table}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TableGrid;