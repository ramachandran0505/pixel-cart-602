import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AuthContainer from '../components/AuthContainer';
import LoginForm from '../components/LoginForm';

const Login = () => {
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
  }, []);

  const handleLogin = (credentials) => {
    // TODO: Connect to the backend API when ready.
    // const response = await fetch('/api/auth/login', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(credentials)
    // });
    // const data = await response.json();
    
    // Mock authentication for now
    const mockUser = {
      id: 1,
      email: credentials.email,
      name: 'Demo User'
    };
    
    localStorage.setItem('user', JSON.stringify(mockUser));
    localStorage.setItem('isAuthenticated', 'true');
    
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex flex-col">
      <Header cartCount={cartCount} />
      
      <main className="flex-1 container mx-auto px-4 py-12 flex items-center justify-center">
        <AuthContainer title="Welcome Back">
          <LoginForm onSubmit={handleLogin} />
        </AuthContainer>
      </main>

      <Footer />
    </div>
  );
};

export default Login;