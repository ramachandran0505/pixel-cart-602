import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Footer = () => {
  const GamepadIcon = Icons?.Gamepad2 || Icons.HelpCircle;
  const TwitterIcon = Icons?.Twitter || Icons.HelpCircle;
  const FacebookIcon = Icons?.Facebook || Icons.HelpCircle;
  const InstagramIcon = Icons?.Instagram || Icons.HelpCircle;

  return (
    <footer className="bg-black/40 backdrop-blur-md border-t border-white/10 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <GamepadIcon className="w-6 h-6 text-purple-400" />
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                GameStore
              </span>
            </div>
            <p className="text-white/60 text-sm">
              Your ultimate destination for the latest and greatest games.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-white/60 hover:text-white transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-white/60 hover:text-white transition-colors text-sm">
                  Cart
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="text-white/60 hover:text-white transition-colors text-sm">
                  Checkout
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Account</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/login" className="text-white/60 hover:text-white transition-colors text-sm">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-white/60 hover:text-white transition-colors text-sm">
                  Register
                </Link>
              </li>
              <li>
                <Link to="/receipt" className="text-white/60 hover:text-white transition-colors text-sm">
                  Order History
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                <TwitterIcon className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                <FacebookIcon className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                <InstagramIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="text-white/60 text-sm">
            © 2024 GameStore. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;