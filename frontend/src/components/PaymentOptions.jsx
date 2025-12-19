import React from 'react';
import * as Icons from 'lucide-react';

const PaymentOptions = ({ selectedMethod, onSelectMethod }) => {
  const CreditCardIcon = Icons?.CreditCard || Icons.HelpCircle;
  const TruckIcon = Icons?.Truck || Icons.HelpCircle;
  const WalletIcon = Icons?.Wallet || Icons.HelpCircle;
  const CheckCircleIcon = Icons?.CheckCircle || Icons.HelpCircle;

  const options = [
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: CreditCardIcon,
      description: 'Pay securely with your card'
    },
    {
      id: 'cod',
      name: 'Cash on Delivery',
      icon: TruckIcon,
      description: 'Pay when you receive your order'
    },
    {
      id: 'wallet',
      name: 'Digital Wallet',
      icon: WalletIcon,
      description: 'Pay with Apple Pay, Google Pay, or PayPal'
    }
  ];

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
      <h3 className="text-xl font-semibold text-white mb-6">Payment Method</h3>
      
      <div className="space-y-3">
        {options.map((option) => {
          const Icon = option.icon;
          const isSelected = selectedMethod === option.id;
          
          return (
            <label
              key={option.id}
              className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
                isSelected
                  ? 'border-purple-500 bg-purple-500/10'
                  : 'border-white/20 hover:border-white/40 bg-white/5'
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value={option.id}
                checked={isSelected}
                onChange={() => onSelectMethod(option.id)}
                className="sr-only"
              />
              
              <div className="flex items-center space-x-4 flex-1">
                <div className={`p-2 rounded-lg ${
                  isSelected ? 'bg-purple-500/20' : 'bg-white/10'
                }`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                
                <div className="flex-1">
                  <h4 className="text-white font-medium">{option.name}</h4>
                  <p className="text-white/60 text-sm">{option.description}</p>
                </div>
                
                {isSelected && (
                  <CheckCircleIcon className="w-5 h-5 text-purple-400" />
                )}
              </div>
            </label>
          );
        })}
      </div>
      
      <div className="mt-6 p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
        <p className="text-blue-400 text-sm">
          💳 Your payment information is encrypted and secure
        </p>
      </div>
    </div>
  );
};

export default PaymentOptions;