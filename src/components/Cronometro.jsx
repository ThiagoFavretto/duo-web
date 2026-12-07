import styled, { css, keyframes } from "styled-components";
import { corDoJogador } from "../styles/tema";
import { useCronometro, corDoTempo } from "../hooks/useRestante";

const pulsar = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.08); }
`;

const Caixa = styled.div`
  position: relative;
  width: ${({ $t }) => $t}px;
  height: ${({ $t }) => $t}px;
  flex-shrink: 0;

  ${({ $urgente }) => $urgente && css`
    animation: ${pulsar} 0.5s ease-in-out infinite;
  `}

  svg {
    position: absolute;
    inset: 0;
    transform: rotate(-90deg);
  }
`;

const Circulo = styled.div`
  position: absolute;
  inset: ${({ $borda }) => $borda}px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: 900;
  font-size: ${({ $t }) => $t * 0.4}px;
  text-transform: uppercase;
  background: ${({ $cor }) => `radial-gradient(circle at 35% 30%, color-mix(in srgb, ${$cor} 70%, white), ${$cor} 70%)`};
  box-shadow: inset 0 -3px 0 rgba(0,0,0,0.2), 0 3px 8px rgba(0,0,0,0.35);
  text-shadow: 0 1px 2px rgba(0,0,0,0.4);
`;

// Avatar redondo com o anel do cronômetro em volta quando é a vez do jogador
// O anel só aparece nos últimos 5 segundos; antes disso não há indicação de tempo
export function AvatarCronometro({ nick, tamanho = 56, prazo, ativo }) {
  const { restante, visivel, fracao } = useCronometro(ativo, prazo);

  const espessura = Math.max(4, tamanho * 0.09);
  const raio = (tamanho - espessura) / 2;
  const circunferencia = 2 * Math.PI * raio;

  return (
    <Caixa $t={tamanho} $urgente={visivel && restante > 0 && restante < 1500}>
      <Circulo $t={tamanho} $borda={espessura + 2} $cor={corDoJogador(nick)}>
        {(nick || "?").trim().charAt(0)}
      </Circulo>
      <svg width={tamanho} height={tamanho}>
        <circle
          cx={tamanho / 2}
          cy={tamanho / 2}
          r={raio}
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth={espessura}
        />
        {visivel && (
          <circle
            cx={tamanho / 2}
            cy={tamanho / 2}
            r={raio}
            fill="none"
            stroke={corDoTempo(fracao)}
            strokeWidth={espessura}
            strokeLinecap="round"
            strokeDasharray={circunferencia}
            strokeDashoffset={circunferencia * (1 - fracao)}
            style={{ transition: "stroke-dashoffset 0.1s linear, stroke 0.3s" }}
          />
        )}
      </svg>
    </Caixa>
  );
}
