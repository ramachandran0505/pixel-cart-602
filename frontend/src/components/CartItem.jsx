import React from 'react';
import * as Icons from 'lucide-react';

const CartItem = ({ item, onUpdateQuantity, onRemove, QuantityControl }) => {
  const TrashIcon = Icons?.Trash2 || Icons.HelpCircle;
  const isFree = item.price === 0;

  return (
    <div className="p-6 hover:bg-white/5 transition-colors">
      <div className="flex items-center space-x-4">
        <div className="flex-shrink-0">
          <img
            src={item.image}
            alt={item.name}
            className="w-20 h-20 rounded-xl object-cover"
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold text-lg truncate">
            {item.name}
          </h3>
          <p className="text-white/60 text-sm mt-1">
            {item.category}
          </p>
          <p className="text-white/80 text-sm mt-2">
            {isFree ? 'Free' : `$${item.price}`}
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <QuantityControl
            quantity={item.quantity}
            onIncrease={() => onUpdateQuantity(item.id, item.quantity + 1)}
            onDecrease={() => onUpdateQuantity(item.id, item.quantity - 1)}
          />
          
          <div className="text-right">
            <p className="text-white font-semibold text-lg">
              {isFree ? 'Free' : `$${(item.price * item.quantity).toFixed(2)}`}
            </p>
          </div>
          
          <button
            onClick={() => onRemove(item.id)}
            className="text-red-400 hover:text-red-300 p-2 rounded-lg hover:bg-red-500/10 transition-all"
            title="Remove item"
          >
            <TrashIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;