import React from 'react';

function Placar({ pontosA, pontosB, posseBola }) {
  return (
    <div style={{ border: '2px solid #ccc', padding: '15px', borderRadius: '8px' }}>
      <h2>Placar</h2>
      <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: '24px' }}>
        <div>
          <h3>Time A</h3>
          <p>{pontosA}</p>
        </div>
        <div>
          <h3>Time B</h3>
          <p>{pontosB}</p>
        </div>
      </div>
      <p style={{ fontWeight: 'bold', color: '#007bff' }}>
        Posse de bola: {posseBola}
      </p>
    </div>
  );
}

export default Placar;