import React from 'react';
import * as Icons from 'lucide-react';

const OrderItems = ({ items }) => {
  const PackageIcon = Icons?.Package || Icons.HelpCircle;

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
        <PackageIcon className="w-5 h-5" />
        <span>Order Items</span>
      </h2>
      
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl">
            <img
              src={item.image}
              alt={item.name}
              className="w-16 h-16 rounded-lg object-cover"
            />
            
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-medium truncate">{item.name}</h3>
              <p className="text-white/60 text-sm">{item.category}</p>
              <p className="text-white/80 text-sm mt-1">Quantity: {item.quantity}</p>
            </div>
            
            <div className="text-right">
              <p className="text-white font-semibold">
                {item.price === 0 ? 'Free' : `$${(item.price * item.quantity).toFixed(2)}`}
              </p>
              {item.price > 0 && (
                <p className="text-white/60 text-xs">
                  ${item.price.toFixed(2)} each
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-6 border-t border-white/10">
        <div className="flex justify-between items-center mb-2">
          <span className="text-white/80">Subtotal</span>
          <span className="text-white">
            ${items.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-white/80">Tax (8%)</span>
          <span className="text-white">
            ${(items.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.08).toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between items-center pt-4 border-t border-white/10">
          <span className="text-white font-semibold text-lg">Total</span>
          <span className="text-white font-bold text-xl">
            ${(items.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.08).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default OrderItems;