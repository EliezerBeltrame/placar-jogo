import React from 'react';

function ControlesGerais({ onReiniciar, onDesfazer, podeDesfazer }) {
  return (
    <div style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
      <button 
        onClick={onDesfazer}
        disabled={!podeDesfazer}
        style={{
          padding: '10px 15px',
          fontSize: '14px',
          backgroundColor: podeDesfazer ? '#ffc107' : '#555',
          color: '#000',
          border: 'none',
          borderRadius: '5px',
          cursor: podeDesfazer ? 'pointer' : 'not-allowed'
        }}
      >
        Desfazer Jogada
      </button>

      <button 
        onClick={onReiniciar}
        style={{
          padding: '10px 15px',
          fontSize: '14px',
          backgroundColor: '#dc3545',
          color: '#fff',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Reiniciar Partida
      </button>
    </div>
  );
}

export default ControlesGerais;