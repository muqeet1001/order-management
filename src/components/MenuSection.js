import React, { useState, useEffect } from 'react';

const MenuSection = ({ menuData, addItemToOrder }) => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedItem, setSelectedItem] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [availableItems, setAvailableItems] = useState([]);
  const [selectedItemPrice, setSelectedItemPrice] = useState(0);

  // Get unique categories from menu data
  const categories = [...new Set(menuData.map(item => item.category))];

  // Update available items when category changes
  useEffect(() => {
    if (selectedCategory) {
      const items = menuData.filter(item => item.category === selectedCategory);
      setAvailableItems(items);
      setSelectedItem('');
      setSelectedItemPrice(0);
    } else {
      setAvailableItems([]);
    }
  }, [selectedCategory, menuData]);

  // Update price when item changes
  useEffect(() => {
    if (selectedItem) {
      const item = menuData.find(item => item.name === selectedItem);
      if (item) {
        setSelectedItemPrice(item.price);
      }
    } else {
      setSelectedItemPrice(0);
    }
  }, [selectedItem, menuData]);

  const handleAddItem = () => {
    if (selectedItem && quantity > 0) {
      const item = menuData.find(item => item.name === selectedItem);
      if (item) {
        addItemToOrder({
          name: selectedItem,
          price: item.price,
          quantity: quantity
        });
        // Reset quantity but keep category and item selected for convenience
        setQuantity(1);
      }
    }
  };

  return (
    <div className="card mb-6">
      <h2 className="text-xl font-bold text-primary-700 mb-4">Add Menu Items</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        {/* Category Selection */}
        <div>
          <label className="block text-gray-600 font-medium mb-2 text-sm">Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="select-field w-full"
          >
            <option value="">Select Category</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
        
        {/* Item Selection */}
        <div>
          <label className="block text-gray-600 font-medium mb-2 text-sm">Item</label>
          <select
            value={selectedItem}
            onChange={(e) => setSelectedItem(e.target.value)}
            className="select-field w-full"
            disabled={!selectedCategory}
          >
            <option value="">Select Item</option>
            {availableItems.map(item => (
              <option key={item.name} value={item.name}>{item.name} - ₹{item.price.toFixed(2)}</option>
            ))}
          </select>
        </div>
        
        {/* Quantity Selection */}
        <div>
          <label className="block text-gray-600 font-medium mb-2 text-sm">Quantity</label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
            className="input-field w-full"
            disabled={!selectedItem}
          />
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <div className="text-lg font-bold text-primary-700">
          Price: ₹{(selectedItemPrice * quantity).toFixed(2)}
        </div>
        
        <button
          onClick={handleAddItem}
          disabled={!selectedItem}
          className={`bg-primary-500 hover:bg-primary-600 text-white font-medium py-2 px-4 rounded-lg shadow-sm transition-all duration-200 transform hover:scale-105 hover:shadow-md ${!selectedItem ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          Add Item
        </button>
      </div>
    </div>
  );
};

export default MenuSection;