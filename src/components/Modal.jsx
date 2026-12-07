import styled, { keyframes } from "styled-components";
import { MdClose } from "react-icons/md";

const surgir = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const saltar = keyframes`
  0% { opacity: 0; transform: translateY(24px) scale(0.92); }
  70% { opacity: 1; transform: translateY(-4px) scale(1.01); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
`;

const Fundo = styled.div`
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: rgba(3, 20, 10, 0.55);
  backdrop-filter: blur(5px);
  animation: ${surgir} 0.2s ease both;
`;

const Painel = styled.div`
  position: relative;
  width: min(${({ $largura }) => $largura}px, 100%);
  max-height: calc(100vh - 32px);
  overflow: auto;
  border-radius: 22px;
  background: linear-gradient(180deg, #ffffff 0%, #f3f6f4 100%);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255,255,255,0.4);
  animation: ${saltar} 0.38s cubic-bezier(.2,.9,.3,1.2) both;
  color: #1c2620;

  /* faixa com as 4 cores do jogo */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 6px;
    background: linear-gradient(90deg, #e53935 0 25%, #1e6fd9 25% 50%, #2e9e3a 50% 75%, #f5c400 75% 100%);
  }
`;

const Cabecalho = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 24px 24px 4px;

  h2 {
    flex: 1;
    font-size: 22px;
    font-weight: 800;
    letter-spacing: -0.3px;
  }

  svg {
    flex-shrink: 0;
  }
`;

const Fechar = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: #e8ede9;
  color: #3b4a40;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 20px;
  transition: background 0.15s;

  &:hover {
    background: #d6ded8;
  }
`;

const Corpo = styled.div`
  padding: 12px 24px 24px;
`;

export function Modal({ aberto, titulo, icone, onFechar, largura = 420, children }) {
  if (!aberto) return null;

  return (
    <Fundo onClick={onFechar}>
      <Painel $largura={largura} onClick={(e) => e.stopPropagation()} role="dialog" aria-label={titulo}>
        {(titulo || onFechar) && (
          <Cabecalho>
            {icone}
            <h2>{titulo}</h2>
            {onFechar && (
              <Fechar onClick={onFechar} aria-label="Fechar">
                <MdClose />
              </Fechar>
            )}
          </Cabecalho>
        )}
        <Corpo>{children}</Corpo>
      </Painel>
    </Fundo>
  );
}

// Botões reutilizados nos modais e no login
export const Botao = styled.button`
  height: 48px;
  padding: 0 22px;
  border: none;
  border-radius: 14px;
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 0.2px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: ${({ $variante }) => ($variante === "secundario" ? "#22302a" : "#fff")};
  background: ${({ $variante }) =>
    $variante === "secundario"
      ? "#e6ece8"
      : $variante === "perigo"
        ? "linear-gradient(180deg, #ef5350, #c62828)"
        : "linear-gradient(180deg, #34d27b, #1f9d55)"};
  box-shadow: ${({ $variante }) =>
    $variante === "secundario" ? "none" : "0 4px 0 rgba(0,0,0,0.18), 0 8px 18px rgba(31,157,85,0.25)"};
  transition: transform 0.12s ease, filter 0.15s ease, opacity 0.15s;

  &:hover:not(:disabled) {
    filter: brightness(1.06);
    transform: translateY(-1px);
  }

  &:active:not(:disabled) {
    transform: translateY(2px);
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;
