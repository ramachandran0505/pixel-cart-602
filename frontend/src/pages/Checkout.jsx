import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PaymentForm from '../components/PaymentForm';
import OrderSummary from '../components/OrderSummary';
import PaymentOptions from '../components/PaymentOptions';

const Checkout = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    if (cart.length === 0) {
      navigate('/cart');
      return;
    }
    setCartItems(cart);
    setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
  }, [navigate]);

  const handlePayment = (paymentData) => {
    setIsProcessing(true);
    
    // TODO: Connect to the backend API when ready.
    // const response = await fetch('/api/checkout', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     items: cartItems,
    //     paymentMethod: selectedPaymentMethod,
    //     paymentData
    //   })
    // });
    
    // Simulate API call
    setTimeout(() => {
      const orderId = Date.now().toString();
      const orderData = {
        id: orderId,
        items: cartItems,
        paymentMethod: selectedPaymentMethod,
        total: cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.08,
        date: new Date().toISOString()
      };
      
      localStorage.setItem('lastOrder', JSON.stringify(orderData));
      localStorage.removeItem('cart');
      
      setIsProcessing(false);
      navigate('/receipt');
    }, 2000);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex flex-col">
      <Header cartCount={cartCount} />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-white mb-8">Checkout</h1>
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <PaymentOptions
              selectedMethod={selectedPaymentMethod}
              onSelectMethod={setSelectedPaymentMethod}
            />
            
            <PaymentForm
              paymentMethod={selectedPaymentMethod}
              onSubmit={handlePayment}
              isProcessing={isProcessing}
            />
          </div>
          
          <div className="lg:col-span-1">
            <OrderSummary
              items={cartItems}
              subtotal={subtotal}
              tax={tax}
              total={total}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Checkout;