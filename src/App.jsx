import React, { useState } from 'react';
import Placar from './components/Placar';
import AcoesJogo from './components/AcoesJogo';
import Historico from './components/Historico';
import ControlesGerais from './components/ControlesGerais';

function App() {
  const [pontosA, setPontosA] = useState(0);
  const [pontosB, setPontosB] = useState(0);
  const [posseBola, setPosseBola] = useState('Time A');
  const [historico, setHistorico] = useState([]);

  // Alterado de 10 para 20 pontos para vencer
  const PONTOS_PARA_VENCER = 20;

  let vencedor = null;
  if (pontosA >= PONTOS_PARA_VENCER) {
    vencedor = 'Time A';
  } else if (pontosB >= PONTOS_PARA_VENCER) {
    vencedor = 'Time B';
  }

  // Função para desfazer a última jogada
  const desfazerJogada = () => {
    if (historico.length === 0) return;

    const ultimaJogada = historico[0];
    setPontosA(ultimaJogada.pontosAAnterior);
    setPontosB(ultimaJogada.pontosBAnterior);
    setPosseBola(ultimaJogada.posseAnterior);
    setHistorico(historico.slice(1));
  };

  // Função para reiniciar a partida
  const reiniciarPartida = () => {
    setPontosA(0);
    setPontosB(0);
    setPosseBola('Time A');
    setHistorico([]);
  };

  return (
    <div style={{ textAlign: 'center', fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1>Placar de Jogo</h1>
      
      {vencedor && (
        <div style={{
          backgroundColor: '#28a745',
          color: 'white',
          padding: '15px',
          borderRadius: '8px',
          marginBottom: '20px',
          fontSize: '20px',
          fontWeight: 'bold'
        }}>
          🏆 {vencedor} venceu a partida!
        </div>
      )}

      <Placar pontosA={pontosA} pontosB={pontosB} posseBola={posseBola} />
      
      {!vencedor ? (
        <AcoesJogo 
          pontosA={pontosA}
          setPontosA={setPontosA} 
          pontosB={pontosB}
          setPontosB={setPontosB} 
          posseBola={posseBola}
          setPosseBola={setPosseBola} 
          historico={historico}
          setHistorico={setHistorico} 
        />
      ) : (
        <p style={{ marginTop: '20px', color: '#aaa' }}>
          Partida finalizada! Clique no botão abaixo para jogar novamente.
        </p>
      )}
      
      <ControlesGerais 
        onReiniciar={reiniciarPartida} 
        onDesfazer={desfazerJogada}
        podeDesfazer={historico.length > 0}
      />
      
      <Historico historico={historico} />
    </div>
  );
}

export default App;