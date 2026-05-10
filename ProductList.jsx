import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectCartCount } from '../CartSlice';

// ── Plant Data ──────────────────────────────────────────────────────────────
const plantCategories = [
  {
    category: '🌵 Succulents & Cacti',
    plants: [
      {
        id: 's1', name: 'Echeveria', price: 8.99,
        description: 'Rosette-shaped beauty, perfect for sunny windowsills.',
        image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&q=80',
      },
      {
        id: 's2', name: 'Aloe Vera', price: 12.99,
        description: 'A classic healer with thick, gel-filled leaves.',
        image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8c10616?w=400&q=80',
      },
      {
        id: 's3', name: 'Barrel Cactus', price: 14.99,
        description: 'Bold and low-maintenance. A desert icon.',
        image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=400&q=80',
      },
      {
        id: 's4', name: 'Haworthia', price: 9.99,
        description: 'Compact and striking with translucent leaf windows.',
        image: 'https://images.unsplash.com/photo-1616680214084-22670b5b5671?w=400&q=80',
      },
      {
        id: 's5', name: 'Jade Plant', price: 11.99,
        description: 'A symbol of good luck and easy to grow.',
        image: 'https://images.unsplash.com/photo-1572539170524-4b9f4f96dda5?w=400&q=80',
      },
      {
        id: 's6', name: 'Sedum Burrito', price: 10.49,
        description: 'Cascading burro's tail, great for hanging baskets.',
        image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&q=80',
      },
      {
        id: 's7', name: 'Agave', price: 17.99,
        description: 'Architectural and dramatic. Thrives with neglect.',
        image: 'https://images.unsplash.com/photo-1504280045299-0e073f73e0f9?w=400&q=80',
      },
    ],
  },
  {
    category: '🌴 Tropical Foliage',
    plants: [
      {
        id: 't1', name: 'Monstera Deliciosa', price: 29.99,
        description: 'The iconic Swiss cheese plant. Bold & dramatic.',
        image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?w=400&q=80',
      },
      {
        id: 't2', name: 'Bird of Paradise', price: 39.99,
        description: 'Paddle-shaped leaves bring tropical vibes indoors.',
        image: 'https://images.unsplash.com/photo-1598514983318-2f64f8f4796c?w=400&q=80',
      },
      {
        id: 't3', name: 'Pothos', price: 7.99,
        description: 'Nearly indestructible trailing vine. Great for beginners.',
        image: 'https://images.unsplash.com/photo-1591958911259-bee2173bdccc?w=400&q=80',
      },
      {
        id: 't4', name: 'Fiddle Leaf Fig', price: 34.99,
        description: 'Large glossy leaves that make a statement.',
        image: 'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=400&q=80',
      },
      {
        id: 't5', name: 'Banana Plant', price: 24.99,
        description: 'Lush, wide leaves that scream tropical paradise.',
        image: 'https://images.unsplash.com/photo-1481349518771-20055b2a7b24?w=400&q=80',
      },
      {
        id: 't6', name: 'Philodendron', price: 15.99,
        description: 'Heart-shaped leaves, fast grower, air purifying.',
        image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400&q=80',
      },
      {
        id: 't7', name: 'Calathea Orbifolia', price: 21.99,
        description: 'Stunning silvery-green striped leaves.',
        image: 'https://images.unsplash.com/photo-1615529328331-f8917597711f?w=400&q=80',
      },
    ],
  },
  {
    category: '💨 Air-Purifying Plants',
    plants: [
      {
        id: 'a1', name: 'Snake Plant', price: 13.99,
        description: 'Filters toxins and thrives in low light.',
        image: 'https://images.unsplash.com/photo-1520302630591-fd1736578e09?w=400&q=80',
      },
      {
        id: 'a2', name: 'Peace Lily', price: 16.99,
        description: 'Elegant white blooms and excellent air cleaner.',
        image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=400&q=80',
      },
      {
        id: 'a3', name: 'Spider Plant', price: 9.49,
        description: 'Fast-growing, pet-friendly, and easy to propagate.',
        image: 'https://images.unsplash.com/photo-1572688484438-313a6642571b?w=400&q=80',
      },
      {
        id: 'a4', name: 'Boston Fern', price: 11.49,
        description: 'Feathery fronds that add humidity and freshness.',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
      },
      {
        id: 'a5', name: 'Rubber Plant', price: 19.99,
        description: 'Deep burgundy leaves with air-purifying power.',
        image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=400&q=80',
      },
      {
        id: 'a6', name: 'Chinese Evergreen', price: 14.49,
        description: 'Tolerates low light and cleans indoor air effectively.',
        image: 'https://images.unsplash.com/photo-1587334274328-64186a80aeee?w=400&q=80',
      },
      {
        id: 'a7', name: 'Bamboo Palm', price: 22.99,
        description: 'Elegant and effective at filtering formaldehyde.',
        image: 'https://images.unsplash.com/photo-1508022713622-df2d8fb7b4cd?w=400&q=80',
      },
    ],
  },
];

// ── Component ────────────────────────────────────────────────────────────────
function ProductList({ onNavigateCart, onNavigateHome }) {
  const dispatch = useDispatch();
  const cartCount = useSelector(selectCartCount);
  const cartItems = useSelector((state) => state.cart.items);
  const [addedIds, setAddedIds] = useState({});

  const isAdded = (id) => !!addedIds[id];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedIds((prev) => ({ ...prev, [plant.id]: true }));
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f0faf0', paddingTop: '64px' }}>
      {/* ── Navbar ── */}
      <nav style={navStyle}>
        <span style={brandStyle} onClick={onNavigateHome}>🌿 Paradise Nursery</span>
        <ul style={navLinksStyle}>
          <li><a onClick={onNavigateHome} style={linkStyle}>Home</a></li>
          <li><a style={{ ...linkStyle, color: '#52b788', fontWeight: 700 }}>Plants</a></li>
          <li>
            <button onClick={onNavigateCart} style={cartBtnStyle}>
              🛒
              {cartCount > 0 && (
                <span style={badgeStyle}>{cartCount}</span>
              )}
            </button>
          </li>
        </ul>
      </nav>

      {/* ── Page Header ── */}
      <div style={{ textAlign: 'center', padding: '48px 20px 16px' }}>
        <h1 style={{ fontFamily: 'Georgia, serif', fontSize: '2.4rem', color: '#2d6a4f' }}>
          Our Plant Collection
        </h1>
        <p style={{ color: '#555', fontSize: '1.05rem', marginTop: '8px' }}>
          Hand-picked plants to transform your space into a green sanctuary.
        </p>
      </div>

      {/* ── Categories ── */}
      {plantCategories.map((cat) => (
        <section key={cat.category} style={sectionStyle}>
          <h2 style={catTitleStyle}>{cat.category}</h2>
          <div style={gridStyle}>
            {cat.plants.map((plant) => (
              <div key={plant.id} style={cardStyle}>
                <img src={plant.image} alt={plant.name} style={imgStyle} />
                <div style={cardBodyStyle}>
                  <div style={plantNameStyle}>{plant.name}</div>
                  <div style={descStyle}>{plant.description}</div>
                  <div style={priceStyle}>${plant.price.toFixed(2)}</div>
                  <button
                    style={{
                      ...addBtnStyle,
                      background: isAdded(plant.id) ? '#95d5b2' : '#52b788',
                      cursor: isAdded(plant.id) ? 'not-allowed' : 'pointer',
                    }}
                    disabled={isAdded(plant.id)}
                    onClick={() => handleAddToCart(plant)}
                  >
                    {isAdded(plant.id) ? '✓ Added' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

// ── Styles ───────────────────────────────────────────────────────────────────
const navStyle = {
  position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  padding: '0 40px', height: '64px',
  background: 'rgba(27, 67, 50, 0.97)',
  boxShadow: '0 2px 16px rgba(0,0,0,0.18)',
};
const brandStyle = {
  fontFamily: 'Georgia, serif', fontSize: '1.4rem', color: '#b7e4c7',
  fontWeight: 700, cursor: 'pointer',
};
const navLinksStyle = {
  display: 'flex', gap: '28px', alignItems: 'center', listStyle: 'none',
};
const linkStyle = {
  color: '#d8f3dc', textDecoration: 'none', fontSize: '0.95rem',
  fontWeight: 500, cursor: 'pointer',
};
const cartBtnStyle = {
  background: 'none', border: 'none', cursor: 'pointer',
  color: '#d8f3dc', fontSize: '1.5rem', position: 'relative',
  display: 'flex', alignItems: 'center',
};
const badgeStyle = {
  background: '#52b788', color: '#fff', borderRadius: '50%',
  fontSize: '0.7rem', fontWeight: 700, minWidth: '18px', height: '18px',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  position: 'absolute', top: '-8px', right: '-10px',
};
const sectionStyle = {
  maxWidth: '1200px', margin: '0 auto 48px auto', padding: '0 24px',
};
const catTitleStyle = {
  fontFamily: 'Georgia, serif', fontSize: '1.7rem', color: '#2d6a4f',
  marginBottom: '20px', paddingBottom: '10px',
  borderBottom: '3px solid #95d5b2',
};
const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(185px, 1fr))',
  gap: '20px',
};
const cardStyle = {
  background: '#fff', borderRadius: '14px', overflow: 'hidden',
  boxShadow: '0 3px 14px rgba(0,0,0,0.08)',
  display: 'flex', flexDirection: 'column',
  transition: 'transform 0.2s',
};
const imgStyle = { width: '100%', height: '150px', objectFit: 'cover' };
const cardBodyStyle = {
  padding: '14px', flex: 1, display: 'flex', flexDirection: 'column',
};
const plantNameStyle = {
  fontWeight: 700, color: '#2d4a2d', fontSize: '0.98rem', marginBottom: '4px',
};
const descStyle = {
  fontSize: '0.8rem', color: '#666', marginBottom: '8px', flex: 1, lineHeight: '1.4',
};
const priceStyle = {
  fontSize: '1rem', fontWeight: 700, color: '#2d6a4f', marginBottom: '10px',
};
const addBtnStyle = {
  color: '#fff', border: 'none', borderRadius: '8px',
  padding: '9px 0', fontSize: '0.86rem', fontWeight: 600,
  width: '100%', transition: 'background 0.2s',
};

export default ProductList;
