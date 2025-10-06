import React, { useState, useEffect } from 'react';

const MenuManagement = ({ menuData, onAddMenuItem, onUpdateMenuItem, onDeleteMenuItem }) => {
  const [newCategory, setNewCategory] = useState('');
  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editItemIndex, setEditItemIndex] = useState(null);
  const [showMenuList, setShowMenuList] = useState(false);
  const [animateForm, setAnimateForm] = useState(false);
  const [animateList, setAnimateList] = useState(false);
  const [lastAddedIndex, setLastAddedIndex] = useState(null);
  
  // Get unique categories from menu data
  const existingCategories = [...new Set(menuData.map(item => item.category))];

  // Handle animations for form and list
  useEffect(() => {
    if (showForm) {
      setTimeout(() => setAnimateForm(true), 50);
    } else {
      setAnimateForm(false);
    }
  }, [showForm]);

  useEffect(() => {
    if (showMenuList) {
      setTimeout(() => setAnimateList(true), 50);
    } else {
      setAnimateList(false);
    }
  }, [showMenuList]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate inputs
    if (!newCategory || !newItemName || !newItemPrice) {
      alert('Please fill all fields');
      return;
    }
    
    // Create new menu item
    const menuItem = {
      category: newCategory,
      name: newItemName,
      price: parseFloat(newItemPrice)
    };
    
    if (editMode && editItemIndex !== null) {
      // Update existing menu item
      onUpdateMenuItem(editItemIndex, menuItem);
    } else {
      // Add new menu item
      onAddMenuItem(menuItem);
      // Set last added index for animation
      setLastAddedIndex(menuData.length);
      setTimeout(() => setLastAddedIndex(null), 1500);
    }
    
    // Reset form
    resetForm();
  };
  
  const resetForm = () => {
    setNewCategory('');
    setNewItemName('');
    setNewItemPrice('');
    setShowForm(false);
    setEditMode(false);
    setEditItemIndex(null);
  };
  
  const handleEdit = (index) => {
    const item = menuData[index];
    setNewCategory(item.category);
    setNewItemName(item.name);
    setNewItemPrice(item.price.toString());
    setEditMode(true);
    setEditItemIndex(index);
    setShowForm(true);
  };

  return (
    <div className="card mb-6 shadow-lg rounded-xl overflow-hidden border border-gray-100">
      <div className="flex justify-between items-center mb-4 bg-gradient-to-r from-primary-500 to-primary-600 p-4 text-white">
        <h2 className="text-xl font-bold">Menu Management</h2>
        <div className="flex space-x-2">
          <button 
            onClick={() => setShowMenuList(!showMenuList)}
            className="px-4 py-2 bg-white text-primary-600 rounded-lg hover:bg-gray-100 shadow-sm transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
          >
            {showMenuList ? 'Hide Menu List' : 'Show Menu List'}
          </button>
          <button 
            onClick={() => {
              if (showForm && (editMode || newCategory || newItemName || newItemPrice)) {
                if (confirm('Discard changes?')) {
                  resetForm();
                }
              } else {
                setShowForm(!showForm);
                setEditMode(false);
              }
            }}
            className="px-4 py-2 bg-white text-primary-600 rounded-lg hover:bg-gray-100 shadow-sm transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
          >
            {showForm ? 'Cancel' : 'Add New Item'}
          </button>
        </div>
      </div>
      
      {/* Menu List */}
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${showMenuList ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="border-t pt-4 mb-6 px-4">
          <h3 className="text-lg font-semibold mb-3 text-primary-600">Menu Items</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-gray-50 text-gray-600 uppercase text-sm leading-normal">
                  <th className="py-3 px-6 text-left">Category</th>
                  <th className="py-3 px-6 text-left">Item Name</th>
                  <th className="py-3 px-6 text-right">Price (₹)</th>
                  <th className="py-3 px-6 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm">
                {menuData.map((item, index) => (
                  <tr 
                    key={index} 
                    className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-primary-50 transition-all duration-200 ${lastAddedIndex === index ? 'animate-pulse bg-green-50' : ''}`}
                  >
                    <td className="py-3 px-6 text-left">{item.category}</td>
                    <td className="py-3 px-6 text-left font-medium">{item.name}</td>
                    <td className="py-3 px-6 text-right">₹{item.price.toFixed(2)}</td>
                    <td className="py-3 px-6 text-center">
                      <div className="flex item-center justify-center">
                        <button 
                          onClick={() => handleEdit(index)}
                          className="transform hover:text-primary-500 hover:scale-125 transition-all duration-200 mr-3 focus:outline-none"
                          title="Edit item"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                          </svg>
                        </button>
                        <button 
                          onClick={() => {
                            if (confirm(`Are you sure you want to delete ${item.name}?`)) {
                              onDeleteMenuItem(index);
                            }
                          }}
                          className="transform hover:text-red-500 hover:scale-125 transition-all duration-200 focus:outline-none"
                          title="Delete item"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      {/* Add/Edit Form */}
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${showForm ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <form onSubmit={handleSubmit} className="border-t pt-4 p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            {/* Category Input/Selection */}
            <div className="transition-all duration-300 transform hover:scale-[1.02]">
              <label className="block text-primary-600 font-medium mb-2">Category</label>
              <div className="flex">
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="select-field w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring focus:ring-primary-200 focus:ring-opacity-50 transition-all duration-200"
                >
                  <option value="">Select or type new</option>
                  {existingCategories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              {/* Allow typing a new category */}
              <div className="mt-2">
                <input
                  type="text"
                  placeholder="Or type new category"
                  value={newCategory === '' || existingCategories.includes(newCategory) ? '' : newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="input-field w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring focus:ring-primary-200 focus:ring-opacity-50 transition-all duration-200"
                />
              </div>
            </div>

            {/* Item Name */}
            <div className="transition-all duration-300 transform hover:scale-[1.02]">
              <label className="block text-primary-600 font-medium mb-2">Item Name</label>
              <input
                type="text"
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
                className="input-field w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring focus:ring-primary-200 focus:ring-opacity-50 transition-all duration-200"
                placeholder="Enter item name"
              />
            </div>

            {/* Item Price */}
            <div className="transition-all duration-300 transform hover:scale-[1.02]">
              <label className="block text-primary-600 font-medium mb-2">Price (₹)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={newItemPrice}
                onChange={(e) => setNewItemPrice(e.target.value)}
                className="input-field w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring focus:ring-primary-200 focus:ring-opacity-50 transition-all duration-200"
                placeholder="Enter price"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={resetForm}
              className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 shadow-sm transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-50 mr-2"
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`px-4 py-2 text-white rounded-lg shadow-sm transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-opacity-50 ${editMode ? 'bg-yellow-500 hover:bg-yellow-600 focus:ring-yellow-400' : 'bg-green-500 hover:bg-green-600 focus:ring-green-400'}`}
            >
              {editMode ? 'Update Item' : 'Add to Menu'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MenuManagement;