import { useState } from "react";
import styled, { keyframes } from "styled-components";

const cair = keyframes`
  0% { transform: translate3d(0, -10vh, 0) rotate(0deg); opacity: 1; }
  100% { transform: translate3d(var(--deriva), 110vh, 0) rotate(var(--giro)); opacity: 0.9; }
`;

const Camada = styled.div`
  position: fixed;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 60;
`;

const Pedaco = styled.span`
  position: absolute;
  top: 0;
  border-radius: 2px;
  animation: ${cair} var(--duracao) cubic-bezier(.3,.1,.5,1) var(--atraso) both;
`;

const CORES = ["#e53935", "#1e6fd9", "#2e9e3a", "#f5c400", "#ffffff"];

function gerarPedacos(quantidade) {
  return Array.from({ length: quantidade }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    largura: 6 + Math.random() * 8,
    altura: 8 + Math.random() * 10,
    cor: CORES[i % CORES.length],
    duracao: 2.2 + Math.random() * 2,
    atraso: Math.random() * 0.8,
    deriva: (Math.random() - 0.5) * 30,
    giro: 360 + Math.random() * 720
  }));
}

export function Confete({ quantidade = 140 }) {
  // Gerado uma vez por montagem
  const [pedacos] = useState(() => gerarPedacos(quantidade));

  return (
    <Camada>
      {pedacos.map((p) => (
        <Pedaco
          key={p.id}
          style={{
            left: `${p.left}%`,
            width: p.largura,
            height: p.altura,
            background: p.cor,
            "--duracao": `${p.duracao}s`,
            "--atraso": `${p.atraso}s`,
            "--deriva": `${p.deriva}vw`,
            "--giro": `${p.giro}deg`
          }}
        />
      ))}
    </Camada>
  );
}
