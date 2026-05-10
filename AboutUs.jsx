import React from 'react';

function AboutUs() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>About Paradise Nursery</h1>
      <p style={styles.text}>
        Welcome to <strong>Paradise Nursery</strong> — your go-to destination for beautiful, healthy houseplants.
        Founded in 2010, we've been helping plant lovers transform their homes into green, vibrant sanctuaries.
      </p>
      <p style={styles.text}>
        Our mission is simple: bring nature indoors. We carefully curate our plant collection to include
        varieties suitable for all experience levels, from beginner-friendly succulents to lush tropical species.
      </p>
      <p style={styles.text}>
        Every plant is grown with care, shipped with love, and backed by our happiness guarantee.
        Whether you're a seasoned gardener or just starting your plant journey, Paradise Nursery is here to help.
      </p>
      <div style={styles.valuesGrid}>
        <div style={styles.valueCard}>
          <span style={styles.icon}>🌱</span>
          <h3>Sustainably Grown</h3>
          <p>All our plants are cultivated using eco-friendly practices.</p>
        </div>
        <div style={styles.valueCard}>
          <span style={styles.icon}>🚚</span>
          <h3>Fast Delivery</h3>
          <p>Plants delivered to your door within 3–5 business days.</p>
        </div>
        <div style={styles.valueCard}>
          <span style={styles.icon}>💚</span>
          <h3>Expert Support</h3>
          <p>Our plant experts are available to help you thrive.</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '900px',
    margin: '60px auto',
    padding: '40px',
    background: 'rgba(255,255,255,0.92)',
    borderRadius: '16px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.10)',
    fontFamily: "'Georgia', serif",
    color: '#2d4a2d',
  },
  heading: {
    fontSize: '2.4rem',
    marginBottom: '20px',
    color: '#2d6a4f',
    borderBottom: '3px solid #95d5b2',
    paddingBottom: '12px',
  },
  text: {
    fontSize: '1.1rem',
    lineHeight: '1.8',
    marginBottom: '18px',
    color: '#3d5a3d',
  },
  valuesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px',
    marginTop: '36px',
  },
  valueCard: {
    background: '#f0faf0',
    borderRadius: '12px',
    padding: '24px',
    textAlign: 'center',
    border: '1px solid #b7e4c7',
  },
  icon: {
    fontSize: '2.4rem',
    display: 'block',
    marginBottom: '12px',
  },
};

export default AboutUs;
