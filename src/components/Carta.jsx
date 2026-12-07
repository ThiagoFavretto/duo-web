import styled, { css, keyframes } from "styled-components";
import { MdBlock, MdSwapHoriz } from "react-icons/md";
import { temaDaCor } from "../styles/tema";

const entrada = keyframes`
  0% { transform: translateY(-70px) scale(0.5) rotate(-12deg); opacity: 0; }
  60% { transform: translateY(6px) scale(1.04); opacity: 1; }
  100% { transform: translateY(0) scale(1); opacity: 1; }
`;

const tremor = keyframes`
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-7px) rotate(-3deg); }
  40% { transform: translateX(7px) rotate(3deg); }
  60% { transform: translateX(-5px) rotate(-2deg); }
  80% { transform: translateX(5px) rotate(2deg); }
`;

const brilho = keyframes`
  0%, 100% { box-shadow: 0 0 0 3px rgba(255,255,255,0.95), 0 0 18px 4px rgba(255, 221, 51, 0.75), 0 10px 18px rgba(0,0,0,0.45); }
  50% { box-shadow: 0 0 0 3px rgba(255,255,255,0.95), 0 0 30px 9px rgba(255, 221, 51, 0.95), 0 10px 18px rgba(0,0,0,0.45); }
`;

const Moldura = styled.div`
  --t: ${({ $t }) => $t}px;
  position: relative;
  flex-shrink: 0;
  width: var(--t);
  height: calc(var(--t) * 1.5);
  padding: calc(var(--t) * 0.045);
  border-radius: calc(var(--t) * 0.1);
  background: #fdfdfd;
  box-shadow: 0 calc(var(--t) * 0.04) calc(var(--t) * 0.12) rgba(0, 0, 0, 0.45),
    inset 0 0 0 1px rgba(0, 0, 0, 0.08);
  user-select: none;
  transition: transform 0.18s ease, box-shadow 0.18s ease, filter 0.2s ease;

  ${({ $clicavel }) => $clicavel && css`
    cursor: pointer;
    &:hover {
      transform: translateY(-22px) scale(1.06);
      z-index: 5;
    }
  `}

  ${({ $jogavel }) => $jogavel && css`
    transform: translateY(-14px);
    animation: ${brilho} 1.6s ease-in-out infinite;
  `}

  ${({ $apagada }) => $apagada && css`
    filter: brightness(0.55) saturate(0.6);
  `}

  ${({ $nova }) => $nova && css`
    animation: ${entrada} 0.45s cubic-bezier(.2,.9,.3,1.2) both;
  `}

  ${({ $tremendo }) => $tremendo && css`
    animation: ${tremor} 0.4s ease both;
  `}
`;

const Face = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: calc(var(--t) * 0.07);
  overflow: hidden;
  background: ${({ $fundo }) => $fundo};
  display: flex;
  align-items: center;
  justify-content: center;

  /* reflexo diagonal */
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(125deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 38%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.18) 100%);
    pointer-events: none;
  }
`;

const Oval = styled.div`
  position: absolute;
  width: 82%;
  height: 74%;
  border-radius: 50%;
  transform: rotate(28deg);
  background: ${({ $fundo }) => $fundo};
  box-shadow: inset 0 0 0 calc(var(--t) * 0.018) rgba(0,0,0,0.12),
    0 calc(var(--t) * 0.01) calc(var(--t) * 0.04) rgba(0,0,0,0.25);
`;

const Simbolo = styled.span`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: "Arial Black", "Segoe UI Black", Impact, system-ui, sans-serif;
  font-weight: 900;
  font-style: italic;
  line-height: 1;
  font-size: ${({ $escala }) => `calc(var(--t) * ${$escala})`};
  color: ${({ $cor }) => $cor};
  -webkit-text-stroke: calc(var(--t) * 0.012) ${({ $contorno }) => $contorno};
  text-shadow: calc(var(--t) * 0.02) calc(var(--t) * 0.025) 0 rgba(0,0,0,0.35);
  filter: drop-shadow(calc(var(--t) * 0.015) calc(var(--t) * 0.02) 0 rgba(0,0,0,0.3));

  svg {
    width: 1em;
    height: 1em;
  }
`;

const Canto = styled.span`
  position: absolute;
  z-index: 1;
  font-family: "Arial Black", "Segoe UI Black", Impact, system-ui, sans-serif;
  font-weight: 900;
  font-style: italic;
  font-size: calc(var(--t) * 0.19);
  line-height: 1;
  color: #fff;
  text-shadow: 0 1px 0 rgba(0,0,0,0.5), 0 0 3px rgba(0,0,0,0.4);
  display: flex;

  svg {
    width: 1em;
    height: 1em;
  }

  ${({ $base }) => $base ? css`
    bottom: calc(var(--t) * 0.06);
    right: calc(var(--t) * 0.07);
    transform: rotate(180deg);
  ` : css`
    top: calc(var(--t) * 0.06);
    left: calc(var(--t) * 0.07);
  `}
`;

const CataVento = styled.span`
  position: relative;
  z-index: 1;
  display: inline-block;
  width: ${({ $tam }) => $tam};
  height: ${({ $tam }) => $tam};
  border-radius: 50%;
  background: conic-gradient(#e53935 0 25%, #1e6fd9 0 50%, #2e9e3a 0 75%, #f5c400 0);
  box-shadow: 0 0 0 calc(var(--t) * 0.012) #fff;
`;

const LogoVerso = styled.span`
  position: relative;
  z-index: 1;
  transform: rotate(-20deg);
  font-family: "Arial Black", Impact, system-ui, sans-serif;
  font-weight: 900;
  font-style: italic;
  font-size: calc(var(--t) * 0.28);
  letter-spacing: calc(var(--t) * -0.01);
  color: #ffd400;
  -webkit-text-stroke: calc(var(--t) * 0.012) #7a0000;
  text-shadow: calc(var(--t) * 0.02) calc(var(--t) * 0.025) 0 #000;
`;

function simboloDe(valor) {
  if (valor === "pular") return <MdBlock />;
  if (valor === "inverter") return <MdSwapHoriz style={{ transform: "rotate(-45deg)" }} />;
  return valor;
}

function escalaDe(valor) {
  if (valor === "pular" || valor === "inverter") return 0.5;
  if (valor.startsWith("+")) return 0.4;
  return 0.56;
}

export function Carta({
  carta,
  verso = false,
  tamanho = 100,
  jogavel = false,
  apagada = false,
  nova = false,
  tremendo = false,
  onClick,
  className,
  style,
  ...resto
}) {
  const props = {
    $t: tamanho,
    $jogavel: jogavel,
    $apagada: apagada,
    $nova: nova,
    $tremendo: tremendo,
    $clicavel: !!onClick,
    onClick,
    className,
    style,
    ...resto
  };

  if (verso || !carta) {
    return (
      <Moldura {...props}>
        <Face $fundo="radial-gradient(circle at 30% 25%, #ff4d4d 0%, #c40000 45%, #6d0000 100%)">
          <Oval $fundo="#111" />
          <LogoVerso>DUO</LogoVerso>
        </Face>
      </Moldura>
    );
  }

  const ehCoringa = carta.valor === "coringa" || carta.valor === "+4";
  const tema = temaDaCor(carta.cor);
  const corEscolhida = ehCoringa && tema.cor !== "#000";

  const fundoFace = ehCoringa
    ? "radial-gradient(circle at 30% 25%, #3a3a46 0%, #17171d 55%, #050507 100%)"
    : `linear-gradient(150deg, ${tema.claro} 0%, ${tema.base} 48%, ${tema.escuro} 100%)`;

  const fundoOval = ehCoringa
    ? corEscolhida
      ? `radial-gradient(circle at 40% 35%, ${tema.claro}, ${tema.base} 60%, ${tema.escuro})`
      : "conic-gradient(from 28deg, #e53935 0 25%, #1e6fd9 0 50%, #2e9e3a 0 75%, #f5c400 0)"
    : "#fff";

  const simbolo = carta.valor === "coringa" ? null : simboloDe(carta.valor);

  return (
    <Moldura {...props}>
      <Face $fundo={fundoFace}>
        <Oval $fundo={fundoOval} />

        {simbolo !== null ? (
          <Simbolo
            $escala={escalaDe(carta.valor)}
            $cor={ehCoringa ? "#fff" : tema.base}
            $contorno={ehCoringa ? "#000" : tema.escuro}
          >
            {simbolo}
          </Simbolo>
        ) : (
          corEscolhida && <CataVento $tam="calc(var(--t) * 0.3)" />
        )}

        <Canto>{simbolo ?? <CataVento $tam="calc(var(--t) * 0.17)" />}</Canto>
        <Canto $base>{simbolo ?? <CataVento $tam="calc(var(--t) * 0.17)" />}</Canto>
      </Face>
    </Moldura>
  );
}
