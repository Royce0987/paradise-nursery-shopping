import React, { useState } from 'react';
import './App.css';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';

function App() {
  const [currentPage, setCurrentPage] = useState('landing'); // 'landing' | 'products' | 'cart'

  return (
    <div>
      {currentPage === 'landing' && (
        <div className="landing-page">
          <div className="landing-content">
            <h1>🌿 Paradise Nursery</h1>
            <p className="tagline">Bring nature indoors — one plant at a time.</p>
            <button
              className="get-started-btn"
              onClick={() => setCurrentPage('products')}
            >
              Get Started
            </button>
          </div>
        </div>
      )}

      {currentPage === 'products' && (
        <ProductList
          onNavigateCart={() => setCurrentPage('cart')}
          onNavigateHome={() => setCurrentPage('landing')}
        />
      )}

      {currentPage === 'cart' && (
        <CartItem
          onNavigateProducts={() => setCurrentPage('products')}
          onNavigateHome={() => setCurrentPage('landing')}
        />
      )}
    </div>
  );
}

export default App;
