import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ReceiptDetails from '../components/ReceiptDetails';
import OrderItems from '../components/OrderItems';
import PrintReceipt from '../components/PrintReceipt';

const Receipt = () => {
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const lastOrder = JSON.parse(localStorage.getItem('lastOrder'));
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    if (!lastOrder) {
      navigate('/');
      return;
    }
    
    setOrder(lastOrder);
    setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
  }, [navigate]);

  const handleContinueShopping = () => {
    localStorage.removeItem('lastOrder');
    navigate('/');
  };

  if (!order) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex flex-col">
      <Header cartCount={cartCount} />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mb-4">
              <Icons.CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Order Confirmed!</h1>
            <p className="text-white/60">Thank you for your purchase</p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <ReceiptDetails order={order} />
              <div className="mt-6">
                <OrderItems items={order.items} />
              </div>
            </div>
            
            <div className="lg:col-span-1">
              <PrintReceipt order={order} />
              
              <div className="mt-6 space-y-3">
                <Link
                  to="/"
                  className="block w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 text-center"
                >
                  Continue Shopping
                </Link>
                
                <button
                  onClick={handleContinueShopping}
                  className="block w-full py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all border border-white/20 text-center"
                >
                  Download Receipt
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Receipt;