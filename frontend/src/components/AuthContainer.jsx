import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const AuthContainer = ({ title, children }) => {
  const GamepadIcon = Icons?.Gamepad2 || Icons.HelpCircle;

  return (
    <div className="w-full max-w-md">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/10">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl">
              <GamepadIcon className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">{title}</h1>
          <p className="text-white/60">GameStore Account</p>
        </div>
        
        {children}
        
        <div className="mt-6 text-center">
          <p className="text-white/60 text-sm">
            Don't have an account?{' '}
            <Link to="/register" className="text-purple-400 hover:text-purple-300 font-medium">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthContainer;