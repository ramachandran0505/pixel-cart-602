import React from 'react';
import * as Icons from 'lucide-react';

const Hero = () => {
  const PlayIcon = Icons?.Play || Icons.HelpCircle;
  const SparklesIcon = Icons?.Sparkles || Icons.HelpCircle;

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm border border-white/10 p-8 md:p-12">
      <div className="relative z-10">
        <div className="max-w-3xl">
          <div className="flex items-center space-x-2 mb-4">
            <SparklesIcon className="w-5 h-5 text-yellow-400" />
            <span className="text-yellow-400 font-semibold text-sm uppercase tracking-wide">
              Special Offer
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Discover Your Next
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              {' '}Adventure
            </span>
          </h1>
          
          <p className="text-white/80 text-lg mb-8 max-w-2xl">
            Explore our curated collection of the latest and greatest games. 
            From indie gems to AAA masterpieces, find your perfect gaming experience.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 flex items-center justify-center space-x-2">
              <PlayIcon className="w-5 h-5" />
              <span>Browse Games</span>
            </button>
            <button className="px-8 py-3 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/20 transition-all border border-white/20">
              View Deals
            </button>
          </div>
        </div>
      </div>
      
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-full blur-3xl transform translate-x-32 -translate-y-32"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl transform -translate-x-40 translate-y-40"></div>
    </section>
  );
};

export default Hero;