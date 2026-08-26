import React from 'react';

function Historico({ historico }) {
  return (
    <div style={{ marginTop: '20px', textAlign: 'left' }}>
      <h3>Histórico da Partida</h3>
      {historico.length === 0 ? (
        <p style={{ color: '#888' }}>Nenhuma ação registrada ainda.</p>
      ) : (
        <ul style={{ maxHeight: '150px', overflowY: 'auto' }}>
          {historico.map((item, index) => (
            <li key={index}>{item.texto}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Historico;