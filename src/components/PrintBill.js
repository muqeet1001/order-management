import React from 'react';

const PrintBill = ({ show, onClose, orderDetails, orderType, selectedTable, calculateTotal }) => {
  if (!show) return null;

  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  const formattedTime = currentDate.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });

  const handlePrint = () => {
    const printContent = document.getElementById('bill-content');
    const originalContents = document.body.innerHTML;
    
    document.body.innerHTML = printContent.innerHTML;
    window.print();
    document.body.innerHTML = originalContents;
    
    // Reload the page after printing to restore the application state
    window.location.reload();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6" id="bill-content">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-primary-600">PARK N EAT</h2>
            <p className="text-lg font-medium text-gray-800">Restaurant Order</p>
            <p className="text-gray-600">{formattedDate} - {formattedTime}</p>
          </div>
          
          <div className="mb-6">
            <div className="flex justify-between mb-2">
              <span className="font-medium">Order Type:</span>
              <span>{orderType}</span>
            </div>
            
            {orderType === 'Dine-in' && (
              <div className="flex justify-between mb-2">
                <span className="font-medium">Table Number:</span>
                <span>{selectedTable}</span>
              </div>
            )}
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-bold mb-3 border-b pb-2">Order Items</h3>
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-600">
                  <th className="pb-2">Item</th>
                  <th className="pb-2 text-center">Qty</th>
                  <th className="pb-2 text-right">Price</th>
                  <th className="pb-2 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {orderDetails.map((item, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="py-2">{item.name}</td>
                    <td className="py-2 text-center">{item.quantity}</td>
                    <td className="py-2 text-right">₹{item.price.toFixed(2)}</td>
                    <td className="py-2 text-right">₹{(item.price * item.quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="flex justify-between items-center font-bold text-lg border-t pt-4">
            <span>Grand Total:</span>
            <span>₹{calculateTotal().toFixed(2)}</span>
          </div>
          
          <div className="mt-8 text-center text-gray-500 text-sm">
            <p>Thank you for your order!</p>
            <p>Please visit again</p>
          </div>
        </div>
        
        <div className="bg-gray-50 px-6 py-4 flex justify-between rounded-b-lg">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
          >
            Close
          </button>
          
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
          >
            Print
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrintBill;