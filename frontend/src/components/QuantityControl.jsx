import React from 'react';
import * as Icons from 'lucide-react';

const QuantityControl = ({ quantity, onIncrease, onDecrease }) => {
  const PlusIcon = Icons?.Plus || Icons.HelpCircle;
  const MinusIcon = Icons?.Minus || Icons.HelpCircle;

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={onDecrease}
        className="w-8 h-8 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-lg border border-white/20 transition-all hover:scale-105"
        disabled={quantity <= 1}
      >
        <MinusIcon className="w-4 h-4" />
      </button>
      
      <span className="w-12 text-center text-white font-semibold">
        {quantity}
      </span>
      
      <button
        onClick={onIncrease}
        className="w-8 h-8 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-lg border border-white/20 transition-all hover:scale-105"
      >
        <PlusIcon className="w-4 h-4" />
      </button>
    </div>
  );
};

export default QuantityControl;