import React from 'react';
import * as Icons from 'lucide-react';

const SearchFilter = ({ searchQuery, setSearchQuery, selectedCategory, setSelectedCategory }) => {
  const SearchIcon = Icons?.Search || Icons.HelpCircle;

  const categories = [
    { value: 'all', label: 'All Games' },
    { value: 'rpg', label: 'RPG' },
    { value: 'fps', label: 'FPS' },
    { value: 'sports', label: 'Sports' },
    { value: 'strategy', label: 'Strategy' },
    { value: 'indie', label: 'Indie' }
  ];

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
          <input
            type="text"
            placeholder="Search games..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-sm text-white placeholder-white/50 rounded-xl border border-white/20 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20"
          />
        </div>
        
        <div className="flex gap-2 flex-wrap">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === category.value
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                  : 'bg-white/10 text-white/80 hover:bg-white/20 border border-white/20'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;