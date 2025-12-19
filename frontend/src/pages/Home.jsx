import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import SearchFilter from '../components/SearchFilter';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cart, setCart] = useState([]);

  useEffect(() => {
    // TODO: Connect to the backend API when ready.
    // const fetchProducts = async () => {
    //   try {
    //     const response = await fetch('/api/products');
    //     const data = await response.json();
    //     setProducts(data);
    //     setFilteredProducts(data);
    //   } catch (error) {
    //     console.error('Error fetching products:', error);
    //   }
    // };
    // fetchProducts();

    // Using mock data for now
    const mockProducts = [
      {
        id: 1,
        name: 'Cyberpunk 2077',
        price: 59.99,
        category: 'rpg',
        image: 'https://via.placeholder.com/300x400/4c1d95/ffffff?text=Cyberpunk+2077',
        rating: 4.5,
        description: 'Open-world action RPG set in Night City'
      },
      {
        id: 2,
        name: 'The Witcher 3',
        price: 39.99,
        category: 'rpg',
        image: 'https://via.placeholder.com/300x400/047857/ffffff?text=The+Witcher+3',
        rating: 4.9,
        description: 'Epic fantasy RPG with rich storytelling'
      },
      {
        id: 3,
        name: 'Call of Duty: MW3',
        price: 69.99,
        category: 'fps',
        image: 'https://via.placeholder.com/300x400/b91c1c/ffffff?text=COD+MW3',
        rating: 4.2,
        description: 'Intense first-person shooter experience'
      },
      {
        id: 4,
        name: 'FIFA 24',
        price: 49.99,
        category: 'sports',
        image: 'https://via.placeholder.com/300x400/15803d/ffffff?text=FIFA+24',
        rating: 4.0,
        description: 'The ultimate football simulation'
      },
      {
        id: 5,
        name: 'Elden Ring',
        price: 59.99,
        category: 'rpg',
        image: 'https://via.placeholder.com/300x400/7c2d12/ffffff?text=Elden+Ring',
        rating: 4.8,
        description: 'Vast open-world dark fantasy adventure'
      },
      {
        id: 6,
        name: 'Valorant',
        price: 0,
        category: 'fps',
        image: 'https://via.placeholder.com/300x400/f97316/ffffff?text=Valorant',
        rating: 4.3,
        description: 'Free-to-play tactical hero shooter'
      }
    ];
    setProducts(mockProducts);
    setFilteredProducts(mockProducts);
  }, []);

  useEffect(() => {
    let filtered = products;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [products, searchQuery, selectedCategory]);

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const buyNow = (product) => {
    addToCart(product);
    // TODO: Implement redirect to checkout page
    // navigate('/checkout');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <Header cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} />
      
      <main className="container mx-auto px-4 py-8">
        <Hero />
        
        <div className="mt-12">
          <SearchFilter
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        </div>

        <div className="mt-8">
          <ProductGrid
            products={filteredProducts}
            onAddToCart={addToCart}
            onBuyNow={buyNow}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Home;