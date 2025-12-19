import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Header = ({ cartCount }) => {
  const CartIcon = Icons?.ShoppingCart || Icons.HelpCircle;
  const MenuIcon = Icons?.Menu || Icons.HelpCircle;
  const GamepadIcon = Icons?.Gamepad2 || Icons.HelpCircle;

  return (
    <header className="bg-black/30 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <GamepadIcon className="w-8 h-8 text-purple-400" />
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              GameStore
            </span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-white/80 hover:text-white transition-colors">
              Home
            </Link>
            <Link to="/cart" className="text-white/80 hover:text-white transition-colors">
              Cart
            </Link>
            <Link to="/login" className="text-white/80 hover:text-white transition-colors">
              Login
            </Link>
            <Link to="/register" className="text-white/80 hover:text-white transition-colors">
              Register
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Link to="/cart" className="relative">
              <CartIcon className="w-6 h-6 text-white/80 hover:text-white transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button className="md:hidden text-white/80 hover:text-white">
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;