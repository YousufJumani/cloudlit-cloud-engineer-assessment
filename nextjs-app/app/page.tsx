import React from 'react';

export default function Home() {
  return (
    <main style={{
      backgroundColor: '#0a0a16',
      color: '#ffffff',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: 'sans-serif'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '1.5rem', opacity: 0.8, marginBottom: '2rem', fontWeight: 300 }}>NEXT.js</h1>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
          Next.js Docker <br /> Assessment
        </h2>
        <p style={{ color: '#888', fontSize: '1.1rem', marginBottom: '3rem' }}>
          Deployed by: Yousaf Nasrullah
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button style={{
            backgroundColor: '#ffffff',
            color: '#000000',
            border: 'none',
            padding: '0.75rem 1.5rem',
            borderRadius: '20px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}>▲ Deploy Now</button>
          <button style={{
            backgroundColor: 'transparent',
            color: '#ffffff',
            border: '1px solid #333',
            padding: '0.75rem 1.5rem',
            borderRadius: '20px',
            cursor: 'pointer'
          }}>Documentation</button>
        </div>
      </div>
    </main>
  );
}
