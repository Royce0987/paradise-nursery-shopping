import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  removeItem,
  updateQuantity,
  selectCartItems,
  selectCartTotal,
  selectCartCount,
} from '../CartSlice';

function CartItem({ onNavigateProducts, onNavigateHome }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);
  const cartCount = useSelector(selectCartCount);
  const [checkoutMsg, setCheckoutMsg] = useState('');

  const handleIncrease = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  const handleDecrease = (item) => {
    if (item.quantity === 1) {
      dispatch(removeItem(item.id));
    } else {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
    }
  };

  const handleDelete = (id) => {
    dispatch(removeItem(id));
  };

  const handleCheckout = () => {
    setCheckoutMsg('🎉 Coming Soon! Checkout will be available shortly.');
    setTimeout(() => setCheckoutMsg(''), 3500);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f0faf0', paddingTop: '64px' }}>

      {/* ── Navbar ── */}
      <nav style={navStyle}>
        <span style={brandStyle} onClick={onNavigateHome}>🌿 Paradise Nursery</span>
        <ul style={navLinksStyle}>
          <li><a onClick={onNavigateHome} style={linkStyle}>Home</a></li>
          <li><a onClick={onNavigateProducts} style={linkStyle}>Plants</a></li>
          <li>
            <button style={cartBtnStyle}>
              🛒
              {cartCount > 0 && <span style={badgeStyle}>{cartCount}</span>}
            </button>
          </li>
        </ul>
      </nav>

      {/* ── Cart Body ── */}
      <div style={containerStyle}>
        <h1 style={titleStyle}>🛒 Your Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div style={emptyStyle}>
            <p style={{ fontSize: '3rem', marginBottom: '16px' }}>🌱</p>
            <p style={{ fontSize: '1.2rem', color: '#555' }}>
              Your cart is empty. Add some plants!
            </p>
            <button style={continueBtnStyle} onClick={onNavigateProducts}>
              Browse Plants
            </button>
          </div>
        ) : (
          <>
            {/* ── Item List ── */}
            {cartItems.map((item) => (
              <div key={item.id} style={itemRowStyle}>
                <img src={item.image} alt={item.name} style={itemImgStyle} />

                <div style={itemInfoStyle}>
                  <div style={itemNameStyle}>{item.name}</div>
                  <div style={unitPriceStyle}>Unit price: ${item.price.toFixed(2)}</div>
                </div>

                {/* Quantity Controls */}
                <div style={qtyWrapStyle}>
                  <button style={qtyBtnStyle} onClick={() => handleDecrease(item)}>−</button>
                  <span style={qtyValStyle}>{item.quantity}</span>
                  <button style={qtyBtnStyle} onClick={() => handleIncrease(item)}>+</button>
                </div>

                {/* Item Subtotal */}
                <div style={itemTotalStyle}>
                  ${(item.price * item.quantity).toFixed(2)}
                </div>

                {/* Delete */}
                <button
                  style={deleteBtnStyle}
                  onClick={() => handleDelete(item.id)}
                  title="Remove item"
                >
                  🗑️
                </button>
              </div>
            ))}

            {/* ── Summary ── */}
            <div style={summaryStyle}>
              <div style={totalLineStyle}>
                <span>Total Amount</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>

              {checkoutMsg && (
                <div style={checkoutMsgStyle}>{checkoutMsg}</div>
              )}

              <div style={actionsStyle}>
                <button style={continueBtnStyle} onClick={onNavigateProducts}>
                  ← Continue Shopping
                </button>
                <button style={checkoutBtnStyle} onClick={handleCheckout}>
                  Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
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
const containerStyle = {
  maxWidth: '860px', margin: '0 auto', padding: '40px 24px',
};
const titleStyle = {
  fontFamily: 'Georgia, serif', fontSize: '2rem', color: '#2d6a4f',
  marginBottom: '28px',
};
const itemRowStyle = {
  background: '#fff', borderRadius: '12px', padding: '18px 20px',
  marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '16px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
  flexWrap: 'wrap',
};
const itemImgStyle = {
  width: '88px', height: '88px', objectFit: 'cover', borderRadius: '10px',
  flexShrink: 0,
};
const itemInfoStyle = { flex: 1, minWidth: '130px' };
const itemNameStyle = {
  fontWeight: 700, color: '#2d4a2d', fontSize: '1rem', marginBottom: '4px',
};
const unitPriceStyle = { fontSize: '0.85rem', color: '#888' };
const qtyWrapStyle = {
  display: 'flex', alignItems: 'center', gap: '10px',
};
const qtyBtnStyle = {
  background: '#52b788', color: '#fff', border: 'none', borderRadius: '6px',
  width: '32px', height: '32px', fontSize: '1.1rem', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontWeight: 700,
};
const qtyValStyle = {
  fontSize: '1.05rem', fontWeight: 600, minWidth: '24px', textAlign: 'center',
  color: '#2d4a2d',
};
const itemTotalStyle = {
  fontWeight: 700, fontSize: '1.05rem', color: '#2d6a4f',
  minWidth: '70px', textAlign: 'right',
};
const deleteBtnStyle = {
  background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem',
  opacity: 0.7, transition: 'opacity 0.2s',
};
const summaryStyle = {
  background: '#fff', borderRadius: '14px', padding: '28px',
  boxShadow: '0 4px 20px rgba(0,0,0,0.07)', marginTop: '24px',
};
const totalLineStyle = {
  display: 'flex', justifyContent: 'space-between',
  fontSize: '1.3rem', fontWeight: 700, color: '#2d6a4f', marginBottom: '24px',
};
const checkoutMsgStyle = {
  background: '#d8f3dc', color: '#2d6a4f', borderRadius: '8px',
  padding: '12px 18px', marginBottom: '18px', fontWeight: 600,
  textAlign: 'center', fontSize: '1rem',
};
const actionsStyle = {
  display: 'flex', gap: '16px', flexWrap: 'wrap',
};
const continueBtnStyle = {
  background: '#fff', color: '#2d6a4f', border: '2px solid #52b788',
  borderRadius: '10px', padding: '13px 32px', fontSize: '1rem',
  fontWeight: 600, cursor: 'pointer', flex: 1, minWidth: '160px',
  transition: 'background 0.2s',
};
const checkoutBtnStyle = {
  background: '#52b788', color: '#fff', border: 'none',
  borderRadius: '10px', padding: '13px 32px', fontSize: '1rem',
  fontWeight: 600, cursor: 'pointer', flex: 1, minWidth: '160px',
  transition: 'background 0.2s',
};
const emptyStyle = {
  textAlign: 'center', padding: '80px 20px',
};

export default CartItem;
