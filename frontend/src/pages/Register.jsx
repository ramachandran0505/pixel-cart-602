import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AuthContainer from '../components/AuthContainer';
import RegisterForm from '../components/RegisterForm';

const Register = () => {
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
  }, []);

  const handleRegister = (userData) => {
    // TODO: Connect to the backend API when ready.
    // const response = await fetch('/api/auth/register', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(userData)
    // });
    // const data = await response.json();
    
    // Mock registration for now
    const mockUser = {
      id: Date.now(),
      email: userData.email,
      name: userData.name
    };
    
    localStorage.setItem('user', JSON.stringify(mockUser));
    localStorage.setItem('isAuthenticated', 'true');
    
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex flex-col">
      <Header cartCount={cartCount} />
      
      <main className="flex-1 container mx-auto px-4 py-12 flex items-center justify-center">
        <AuthContainer title="Create Account">
          <RegisterForm onSubmit={handleRegister} />
        </AuthContainer>
      </main>

      <Footer />
    </div>
  );
};

export default Register;