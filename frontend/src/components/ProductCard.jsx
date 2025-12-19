import React from 'react';
import * as Icons from 'lucide-react';

const ProductCard = ({ product, onAddToCart, onBuyNow }) => {
  const ShoppingCartIcon = Icons?.ShoppingCart || Icons.HelpCircle;
  const StarIcon = Icons?.Star || Icons.HelpCircle;
  const isFree = product.price === 0;

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all hover:transform hover:scale-105">
      <div className="aspect-w-3 aspect-h-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-white font-semibold text-lg truncate">
            {product.name}
          </h3>
          <div className="flex items-center space-x-1 text-yellow-400">
            <StarIcon className="w-4 h-4 fill-current" />
            <span className="text-white text-sm">{product.rating}</span>
          </div>
        </div>
        
        <p className="text-white/60 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-white">
            {isFree ? 'Free' : `$${product.price}`}
          </span>
          <span className="text-xs text-white/50 uppercase tracking-wide">
            {product.category}
          </span>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => onAddToCart(product)}
            className="flex-1 px-3 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg font-medium transition-all border border-white/20 flex items-center justify-center space-x-2"
          >
            <ShoppingCartIcon className="w-4 h-4" />
            <span>Add</span>
          </button>
          <button
            onClick={() => onBuyNow(product)}
            className="flex-1 px-3 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg font-medium transition-all transform hover:scale-105"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;