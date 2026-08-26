import React from 'react';

function AcoesJogo({ pontosA, setPontosA, pontosB, setPontosB, posseBola, setPosseBola, historico, setHistorico }) {
  
  // Função para somar os pontos
  const adicionarPonto = (time, qtd) => {
    const hora = new Date().toLocaleTimeString();
    
    if (time === 'A') {
      const novoTotalA = pontosA + qtd; // Soma o valor antigo com o novo
      setPontosA(novoTotalA);
      
      // Adiciona a ação no histórico
      setHistorico([
        {
          texto: `[${hora}] Time A marcou +${qtd} ponto(s) (Total: ${novoTotalA})`,
          pontosAAnterior: pontosA,
          pontosBAnterior: pontosB,
          posseAnterior: posseBola
        },
        ...historico
      ]);
    } else {
      const novoTotalB = pontosB + qtd; // Soma o valor antigo com o novo
      setPontosB(novoTotalB);
      
      // Adiciona a ação no histórico
      setHistorico([
        {
          texto: `[${hora}] Time B marcou +${qtd} ponto(s) (Total: ${novoTotalB})`,
          pontosAAnterior: pontosA,
          pontosBAnterior: pontosB,
          posseAnterior: posseBola
        },
        ...historico
      ]);
    }
  };

  const alternarPosse = () => {
    const hora = new Date().toLocaleTimeString();
    const novaPosse = posseBola === 'Time A' ? 'Time B' : 'Time A';

    setHistorico([
      {
        texto: `[${hora}] Posse alterada para ${novaPosse}`,
        pontosAAnterior: pontosA,
        pontosBAnterior: pontosB,
        posseAnterior: posseBola
      },
      ...historico
    ]);

    setPosseBola(novaPosse);
  };

  return (
    <div style={{ margin: '20px 0', display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
      <div>
        <strong>Time A: </strong>
        <button onClick={() => adicionarPonto('A', 1)}>+1</button>
        <button onClick={() => adicionarPonto('A', 2)}>+2</button>
        <button onClick={() => adicionarPonto('A', 3)}>+3</button>
      </div>

      <div>
        <strong>Time B: </strong>
        <button onClick={() => adicionarPonto('B', 1)}>+1</button>
        <button onClick={() => adicionarPonto('B', 2)}>+2</button>
        <button onClick={() => adicionarPonto('B', 3)}>+3</button>
      </div>

      <button onClick={alternarPosse} style={{ marginTop: '10px' }}>
        Alternar Posse de Bola
      </button>
    </div>
  );
}

export default AcoesJogo;