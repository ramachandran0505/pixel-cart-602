import React from 'react';
import * as Icons from 'lucide-react';

const OrderSummary = ({ items, subtotal, tax, total }) => {
  const ShoppingBagIcon = Icons?.ShoppingBag || Icons.HelpCircle;
  const isFree = total === 0;

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 p-6 sticky top-6">
      <h3 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
        <ShoppingBagIcon className="w-5 h-5" />
        <span>Order Summary</span>
      </h3>
      
      <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
        {items.map((item) => (
          <div key={item.id} className="flex items-center space-x-3 pb-3 border-b border-white/10 last:border-0">
            <img
              src={item.image}
              alt={item.name}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div className="flex-1 min-w-0">
              <h4 className="text-white text-sm font-medium truncate">{item.name}</h4>
              <p className="text-white/60 text-xs">Qty: {item.quantity}</p>
            </div>
            <div className="text-right">
              <p className="text-white text-sm font-semibold">
                {item.price === 0 ? 'Free' : `$${(item.price * item.quantity).toFixed(2)}`}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="space-y-3 pt-4 border-t border-white/10">
        <div className="flex justify-between items-center">
          <span className="text-white/80 text-sm">Subtotal</span>
          <span className="text-white text-sm">${subtotal.toFixed(2)}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-white/80 text-sm">Tax (8%)</span>
          <span className="text-white text-sm">${tax.toFixed(2)}</span>
        </div>
        
        <div className="flex justify-between items-center pt-3 border-t border-white/10">
          <span className="text-white font-semibold">Total</span>
          <span className="text-white font-bold text-lg">
            {isFree ? 'Free' : `$${total.toFixed(2)}`}
          </span>
        </div>
      </div>
      
      <div className="mt-4 p-3 bg-green-500/10 rounded-lg border border-green-500/20">
        <p className="text-green-400 text-xs text-center">
          ✅ Secure SSL Encrypted Payment
        </p>
      </div>
    </div>
  );
};

export default OrderSummary;