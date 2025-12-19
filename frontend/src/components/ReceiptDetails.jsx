import React from 'react';
import * as Icons from 'lucide-react';

const ReceiptDetails = ({ order }) => {
  const CalendarIcon = Icons?.Calendar || Icons.HelpCircle;
  const HashIcon = Icons?.Hash || Icons.HelpCircle;
  const CreditCardIcon = Icons?.CreditCard || Icons.HelpCircle;
  const UserIcon = Icons?.User || Icons.HelpCircle;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPaymentMethod = (method) => {
    switch (method) {
      case 'card': return 'Credit/Debit Card';
      case 'cod': return 'Cash on Delivery';
      case 'wallet': return 'Digital Wallet';
      default: return 'Unknown';
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
      <h2 className="text-xl font-semibold text-white mb-6">Order Details</h2>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <HashIcon className="w-5 h-5 text-purple-400" />
            <div>
              <p className="text-white/60 text-sm">Order ID</p>
              <p className="text-white font-medium">#{order.id}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <CalendarIcon className="w-5 h-5 text-purple-400" />
            <div>
              <p className="text-white/60 text-sm">Order Date</p>
              <p className="text-white font-medium">{formatDate(order.date)}</p>
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <CreditCardIcon className="w-5 h-5 text-purple-400" />
            <div>
              <p className="text-white/60 text-sm">Payment Method</p>
              <p className="text-white font-medium">{getPaymentMethod(order.paymentMethod)}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <UserIcon className="w-5 h-5 text-purple-400" />
            <div>
              <p className="text-white/60 text-sm">Status</p>
              <p className="text-green-400 font-medium">Confirmed</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-6 p-4 bg-green-500/10 rounded-lg border border-green-500/20">
        <div className="flex items-center space-x-2">
          <Icons.CheckCircle className="w-5 h-5 text-green-400" />
          <p className="text-green-400 text-sm font-medium">
            Your order has been confirmed and will be processed shortly
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReceiptDetails;