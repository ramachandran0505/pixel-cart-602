import React from 'react';
import * as Icons from 'lucide-react';

const CartSummary = ({ subtotal, tax, total, onCheckout }) => {
  const CreditCardIcon = Icons?.CreditCard || Icons.HelpCircle;
  const isFree = total === 0;

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 p-6 sticky top-6">
      <h3 className="text-xl font-semibold text-white mb-6">Order Summary</h3>
      
      <div className="space-y-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-white/80">Subtotal</span>
          <span className="text-white">${subtotal.toFixed(2)}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-white/80">Tax (8%)</span>
          <span className="text-white">${tax.toFixed(2)}</span>
        </div>
        
        <div className="border-t border-white/10 pt-4">
          <div className="flex justify-between items-center">
            <span className="text-white font-semibold">Total</span>
            <span className="text-white font-bold text-xl">
              {isFree ? 'Free' : `$${total.toFixed(2)}`}
            </span>
          </div>
        </div>
      </div>
      
      <button
        onClick={onCheckout}
        className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
      >
        <CreditCardIcon className="w-5 h-5" />
        <span>Proceed to Checkout</span>
      </button>
      
      <div className="mt-4 text-center">
        <p className="text-white/60 text-xs">
          Secure checkout powered by Stripe
        </p>
      </div>
    </div>
  );
};

export default CartSummary;