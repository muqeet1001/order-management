import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TableGrid from './components/TableGrid';
import MenuSection from './components/MenuSection';
import OrderTable from './components/OrderTable';
import ActionButtons from './components/ActionButtons';
import PrintBill from './components/PrintBill';
import MenuManagement from './components/MenuManagement';

const App = () => {
  // State management
  const [selectedTable, setSelectedTable] = useState(null);
  const [orderType, setOrderType] = useState('Dine-in');
  const [orders, setOrders] = useState([]);
  const [showPrintBill, setShowPrintBill] = useState(false);
  
  // Menu data state
  const [menuData, setMenuData] = useState([
    { category: 'Veg Gravy', name: 'Paneer Butter Masala', price: 200.00 },
    { category: 'Veg Gravy', name: 'Veg Kadai', price: 180.00 },
    { category: 'Veg Gravy', name: 'Palak Paneer', price: 190.00 },
    { category: 'Non-Veg Gravy', name: 'Butter Chicken', price: 250.00 },
    { category: 'Non-Veg Gravy', name: 'Chicken Tikka Masala', price: 270.00 },
    { category: 'Rice', name: 'Jeera Rice', price: 120.00 },
    { category: 'Rice', name: 'Veg Biryani', price: 180.00 },
    { category: 'Rice', name: 'Chicken Biryani', price: 220.00 },
    { category: 'Breads', name: 'Tandoori Roti', price: 30.00 },
    { category: 'Breads', name: 'Butter Naan', price: 50.00 },
    { category: 'Desserts', name: 'Gulab Jamun', price: 80.00 },
    { category: 'Desserts', name: 'Ice Cream', price: 90.00 },
  ]);
  
  // Function to add a new menu item
  const addMenuItem = (newItem) => {
    // Check if item with same name already exists
    const itemExists = menuData.some(item => item.name.toLowerCase() === newItem.name.toLowerCase());
    
    if (itemExists) {
      alert(`Menu item "${newItem.name}" already exists!`);
      return;
    }
    
    // Add new item to menu data
    setMenuData([...menuData, newItem]);
  };
  
  // Function to update a menu item
  const updateMenuItem = (index, updatedItem) => {
    // Check if updated name conflicts with another item (excluding the current one)
    const nameConflict = menuData.some((item, i) => 
      i !== index && item.name.toLowerCase() === updatedItem.name.toLowerCase()
    );
    
    if (nameConflict) {
      alert(`Another menu item with name "${updatedItem.name}" already exists!`);
      return;
    }
    
    // Update the menu item
    const updatedMenuData = [...menuData];
    updatedMenuData[index] = updatedItem;
    setMenuData(updatedMenuData);
  };
  
  // Function to delete a menu item
  const deleteMenuItem = (index) => {
    // Check if item is in any current orders
    const itemName = menuData[index].name;
    const isInOrders = orders.some(order => order.name === itemName);
    
    if (isInOrders) {
      alert(`Cannot delete "${itemName}" as it is in current orders. Clear orders first.`);
      return;
    }
    
    // Delete the menu item
    const updatedMenuData = [...menuData];
    updatedMenuData.splice(index, 1);
    setMenuData(updatedMenuData);
  };

  // Add item to order
  const addItemToOrder = (item) => {
    // Check if item already exists in order
    const existingItemIndex = orders.findIndex(orderItem => orderItem.name === item.name);
    
    if (existingItemIndex !== -1) {
      // Update quantity if item already exists
      const updatedOrders = [...orders];
      updatedOrders[existingItemIndex].quantity += item.quantity;
      setOrders(updatedOrders);
    } else {
      // Add new item to order
      setOrders([...orders, item]);
    }
  };

  // Remove item from order
  const removeItem = (index) => {
    const updatedOrders = [...orders];
    updatedOrders.splice(index, 1);
    setOrders(updatedOrders);
  };

  // Clear all items
  const clearOrder = () => {
    setOrders([]);
    if (orderType === 'Dine-in') {
      setSelectedTable(null);
    }
  };

  // Calculate total
  const calculateTotal = () => {
    return orders.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  // Print bill
  const printBill = () => {
    if (orders.length > 0) {
      setShowPrintBill(true);
    }
  };

  return (
    <div className="h-screen bg-gray-50 overflow-hidden">
      {/* Main Content */}
      <div className="flex flex-col h-full overflow-hidden">
        <Header orderType={orderType} setOrderType={setOrderType} />
        
        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-6xl mx-auto">
            <div className="space-y-6">
              {orderType === 'Dine-in' && (
                <TableGrid 
                  selectedTable={selectedTable} 
                  setSelectedTable={setSelectedTable} 
                  orders={orders}
                />
              )}
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <MenuSection 
                  menuData={menuData} 
                  addItemToOrder={addItemToOrder} 
                />
                
                <OrderTable 
                  orders={orders} 
                  removeItem={removeItem} 
                  calculateTotal={calculateTotal} 
                />
              </div>
              
              <ActionButtons 
                onClear={clearOrder} 
                onPrintBill={printBill} 
                hasItems={orders.length > 0} 
              />
              
              <MenuManagement 
                menuData={menuData}
                onAddMenuItem={addMenuItem}
                onUpdateMenuItem={updateMenuItem}
                onDeleteMenuItem={deleteMenuItem}
              />
            </div>
          </div>
        </div>
      </div>
      
      {showPrintBill && (
        <PrintBill 
          show={showPrintBill}
          onClose={() => setShowPrintBill(false)} 
          orderDetails={orders} 
          orderType={orderType} 
          selectedTable={selectedTable} 
          calculateTotal={calculateTotal} 
        />
      )}
    </div>
  );
};

export default App;