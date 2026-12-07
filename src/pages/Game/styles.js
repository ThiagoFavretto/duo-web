import styled, { css, keyframes } from "styled-components";

/* =======================
   ANIMAÇÕES
======================= */

const girar = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const pulsoVez = keyframes`
  0%, 100% { box-shadow: 0 0 0 2px rgba(255, 221, 51, 0.9), 0 0 18px 4px rgba(255, 221, 51, 0.45); }
  50% { box-shadow: 0 0 0 3px rgba(255, 221, 51, 1), 0 0 32px 10px rgba(255, 221, 51, 0.7); }
`;

const pulsoAlvo = keyframes`
  0%, 100% { box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.9), 0 0 18px 4px rgba(239, 68, 68, 0.5); }
  50% { box-shadow: 0 0 0 4px rgba(239, 68, 68, 1), 0 0 36px 12px rgba(239, 68, 68, 0.75); }
`;

const estampa = keyframes`
  0% { transform: translate(-50%, -50%) scale(2.6) rotate(-25deg); opacity: 0; }
  35% { transform: translate(-50%, -50%) scale(0.9) rotate(-8deg); opacity: 1; }
  50% { transform: translate(-50%, -50%) scale(1.05) rotate(-10deg); }
  80% { transform: translate(-50%, -50%) scale(1) rotate(-10deg); opacity: 1; }
  100% { transform: translate(-50%, -50%) scale(1) rotate(-10deg); opacity: 0; }
`;

const subir = keyframes`
  0% { transform: translate(-50%, 0) scale(0.6); opacity: 0; }
  20% { transform: translate(-50%, -14px) scale(1.15); opacity: 1; }
  80% { transform: translate(-50%, -40px) scale(1); opacity: 1; }
  100% { transform: translate(-50%, -60px) scale(0.9); opacity: 0; }
`;

const tremer = keyframes`
  0%, 100% { transform: translate(0, 0); }
  20% { transform: translate(-6px, 2px); }
  40% { transform: translate(6px, -2px); }
  60% { transform: translate(-4px, 1px); }
  80% { transform: translate(4px, -1px); }
`;

const bannerEntra = keyframes`
  0% { opacity: 0; transform: translate(-50%, -10px) scale(0.7); }
  12% { opacity: 1; transform: translate(-50%, 0) scale(1.06); }
  20% { transform: translate(-50%, 0) scale(1); }
  85% { opacity: 1; transform: translate(-50%, 0) scale(1); }
  100% { opacity: 0; transform: translate(-50%, -8px) scale(0.96); }
`;

const voar = keyframes`
  0% { transform: translate(0, 0) rotate(0deg) scale(var(--s0)); opacity: 1; }
  100% { transform: translate(var(--dx), var(--dy)) rotate(var(--rot)) scale(var(--s1)); opacity: 1; }
`;

const onda = keyframes`
  0% { transform: translate(-50%, -50%) scale(0); opacity: 0.75; }
  100% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
`;

const pousar = keyframes`
  0% { transform: scale(1.18) rotate(var(--rot)); }
  60% { transform: scale(0.97) rotate(var(--rot)); }
  100% { transform: scale(1) rotate(var(--rot)); }
`;

const giroInverter = keyframes`
  0% { transform: rotate(0deg) scale(1); }
  50% { transform: rotate(180deg) scale(1.15); }
  100% { transform: rotate(360deg) scale(1); }
`;

const aparecerCor = keyframes`
  0% { transform: scale(0.3) rotate(-90deg); opacity: 0; }
  100% { transform: scale(1) rotate(0deg); opacity: 1; }
`;

const piscar = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.55; }
`;

/* =======================
   ESTRUTURA
======================= */

export const Tela = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: #fff;
`;

export const BarraTopo = styled.header`
  position: relative;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 16px;
`;

export const Chip = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(0, 0, 0, 0.28);
  color: #fff;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  backdrop-filter: blur(6px);
  transition: background 0.15s;

  &:hover {
    background: rgba(0, 0, 0, 0.42);
  }

  b {
    font-family: ui-monospace, "Cascadia Code", Consolas, monospace;
    letter-spacing: 2px;
    font-size: 15px;
  }

  svg {
    font-size: 18px;
  }
`;

export const GrupoBotoes = styled.div`
  display: flex;
  gap: 8px;
`;

export const BotaoIcone = styled(Chip)`
  width: 38px;
  padding: 0;
  justify-content: center;
`;

export const Mesa = styled.main`
  position: relative;
  flex: 1;
  min-height: 0;
`;

export const Feltro = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  width: min(86vw, 1100px);
  height: min(70%, 520px);
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(ellipse at center, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.0) 55%, rgba(0,0,0,0.25) 100%);
  box-shadow: inset 0 0 0 10px rgba(0, 0, 0, 0.12), inset 0 0 60px rgba(0, 0, 0, 0.35);
  pointer-events: none;
`;

/* =======================
   ASSENTOS DOS ADVERSÁRIOS
======================= */

export const Assento = styled.div`
  position: absolute;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 10px 12px 8px;
  min-width: 112px;
  border-radius: 18px;
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(4px);
  transition: background 0.3s, transform 0.3s, opacity 0.3s;
  z-index: 3;

  ${({ $vez }) => $vez && css`
    background: rgba(0, 0, 0, 0.45);
    transform: translate(-50%, -50%) scale(1.08);
    animation: ${pulsoVez} 1.4s ease-in-out infinite;
  `}

  ${({ $alvo }) => $alvo && css`
    animation: ${pulsoAlvo} 0.8s ease-in-out infinite;
  `}

  ${({ $tremendo }) => $tremendo && css`
    & > * {
      animation: ${tremer} 0.45s ease both;
    }
  `}

  ${({ $saiu }) => $saiu && css`
    opacity: 0.35;
  `}
`;

export const NomeAssento = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  max-width: 150px;
  font-weight: 800;
  font-size: 14px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);

  span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  svg {
    color: #ffd54f;
    flex-shrink: 0;
  }
`;

export const ContadorCartas = styled.span`
  min-width: 26px;
  height: 22px;
  padding: 0 7px;
  border-radius: 999px;
  background: ${({ $alerta, $duo }) => ($duo ? "linear-gradient(180deg, #ffe066, #f5b700)" : $alerta ? "#ef4444" : "rgba(255,255,255,0.92)")};
  color: ${({ $alerta, $duo }) => ($alerta && !$duo ? "#fff" : "#1c2620")};
  font-size: 12px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  ${({ $alerta }) => $alerta && css`
    animation: ${piscar} 0.9s ease-in-out infinite;
  `}
`;

export const MiniLeque = styled.div`
  position: relative;
  height: 38px;
  width: ${({ $largura }) => $largura}px;

  & > div {
    position: absolute;
    bottom: 0;
    transform-origin: 50% 120%;
  }
`;

export const EfeitoAssento = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 8;
  pointer-events: none;
  white-space: nowrap;
  font-weight: 900;

  ${({ $tipo }) => $tipo === "pular" && css`
    font-size: 64px;
    color: #ef4444;
    filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.6));
    animation: ${estampa} 1.5s ease both;
  `}

  ${({ $tipo }) => ($tipo === "mais" || $tipo === "compra") && css`
    top: 0;
    padding: 6px 14px;
    border-radius: 999px;
    font-size: 22px;
    background: ${$tipo === "mais" ? "linear-gradient(180deg, #ff5a5a, #c62828)" : "linear-gradient(180deg, #34d27b, #1f9d55)"};
    box-shadow: 0 6px 16px rgba(0,0,0,0.45);
    animation: ${subir} 1.6s ease both;
  `}

  ${({ $tipo }) => $tipo === "duo" && css`
    top: 0;
    padding: 6px 16px;
    border-radius: 999px;
    font-size: 24px;
    letter-spacing: 2px;
    color: #1c2620;
    background: linear-gradient(180deg, #ffe066, #f5b700);
    box-shadow: 0 6px 16px rgba(0,0,0,0.45);
    animation: ${subir} 1.6s ease both;
  `}

  ${({ $tipo }) => $tipo === "tempo" && css`
    font-size: 40px;
    animation: ${estampa} 1.3s ease both;
  `}
`;

/* =======================
   CENTRO DA MESA
======================= */

export const Centro = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  z-index: 2;
`;

export const Pilhas = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: ${({ $t }) => $t * 0.35}px;
`;

export const AnelSentido = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  width: ${({ $t }) => $t * 3}px;
  height: ${({ $t }) => $t * 3}px;
  margin-left: ${({ $t }) => -$t * 1.5}px;
  margin-top: ${({ $t }) => -$t * 1.5}px;
  pointer-events: none;
  z-index: -1;
  color: ${({ $cor }) => $cor};
  transition: color 0.4s;

  & > svg {
    width: 100%;
    height: 100%;
    animation: ${girar} 14s linear infinite;
    animation-direction: ${({ $sentido }) => ($sentido < 0 ? "reverse" : "normal")};
    opacity: 0.4;
  }

  ${({ $girando }) => $girando && css`
    animation: ${giroInverter} 0.8s cubic-bezier(.4,1.6,.5,1) both;
  `}
`;

export const Baralho = styled.div`
  position: relative;
  width: ${({ $t }) => $t}px;
  height: ${({ $t }) => $t * 1.5}px;
  cursor: ${({ $ativo }) => ($ativo ? "pointer" : "default")};
  transition: transform 0.15s;

  & > div {
    position: absolute;
  }

  ${({ $ativo }) => $ativo && css`
    &:hover {
      transform: translateY(-4px) scale(1.03);
    }
    & > div:last-child {
      animation: ${pulsoVez} 1.4s ease-in-out infinite;
      border-radius: ${({ $t }) => $t * 0.1}px;
    }
  `}

  ${({ $penalidade }) => $penalidade && css`
    & > div:last-child {
      animation: ${pulsoAlvo} 0.8s ease-in-out infinite;
    }
  `}
`;

export const EtiquetaBaralho = styled.div`
  position: absolute;
  left: 50%;
  bottom: -14px;
  transform: translateX(-50%);
  z-index: 3;
  padding: 4px 12px;
  border-radius: 999px;
  white-space: nowrap;
  font-size: 13px;
  font-weight: 900;
  color: #fff;
  background: ${({ $penalidade }) => ($penalidade ? "linear-gradient(180deg, #ff5a5a, #c62828)" : "linear-gradient(180deg, #34d27b, #1f9d55)")};
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);
  pointer-events: none;
`;

export const Descarte = styled.div`
  position: relative;
  width: ${({ $t }) => $t}px;
  height: ${({ $t }) => $t * 1.5}px;

  & > div {
    position: absolute;
    inset: 0;
  }
`;

export const CartaPilha = styled.div`
  --rot: ${({ $rot }) => $rot}deg;
  transform: rotate(var(--rot));

  ${({ $topo }) => $topo && css`
    animation: ${pousar} 0.35s ease-out both;
  `}
`;

export const BrilhoCor = styled.div`
  position: absolute;
  inset: -18px;
  border-radius: 24px;
  background: radial-gradient(ellipse at center, ${({ $cor }) => $cor} 0%, transparent 70%);
  opacity: 0.55;
  filter: blur(10px);
  transition: background 0.4s;
`;

export const Acumulado = styled.div`
  position: absolute;
  top: -18px;
  right: -22px;
  z-index: 6;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: 900;
  background: radial-gradient(circle at 35% 30%, #ff7676, #c62828 70%);
  border: 3px solid #fff;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.5);
  animation: ${tremer} 0.5s ease both;
`;

export const StatusVez = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 999px;
  font-weight: 800;
  font-size: 15px;
  white-space: nowrap;
  background: ${({ $minha }) => ($minha ? "linear-gradient(180deg, #ffe066, #f5b700)" : "rgba(0, 0, 0, 0.35)")};
  color: ${({ $minha }) => ($minha ? "#3a2a00" : "#fff")};
  box-shadow: ${({ $minha }) => ($minha ? "0 0 24px rgba(255, 210, 0, 0.6)" : "none")};
  transition: background 0.3s, color 0.3s;

  i {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: ${({ $cor }) => $cor};
    box-shadow: 0 0 0 2px rgba(255,255,255,0.8);
  }
`;

export const Dica = styled.div`
  font-size: 13px;
  font-weight: 700;
  opacity: 0.9;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
  text-align: center;
`;

/* =======================
   SELETOR DE COR DO CORINGA
======================= */

export const SeletorCor = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 20;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 18px 22px;
  border-radius: 24px;
  background: rgba(10, 20, 14, 0.82);
  backdrop-filter: blur(6px);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);

  h3 {
    font-size: 18px;
    font-weight: 900;
  }

  /* barra de tempo compacta dentro do seletor */
  & > div:last-child {
    width: 168px;
    margin-bottom: 0;
  }
`;

export const Roda = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 78px);
  grid-template-rows: repeat(2, 78px);
  gap: 6px;
  animation: ${aparecerCor} 0.35s cubic-bezier(.2,.9,.3,1.2) both;
`;

export const Fatia = styled.button`
  border: 3px solid rgba(255, 255, 255, 0.9);
  cursor: pointer;
  background: ${({ $tema }) => `radial-gradient(circle at 35% 30%, ${$tema.claro}, ${$tema.base} 55%, ${$tema.escuro})`};
  border-radius: ${({ $canto }) => $canto};
  transition: transform 0.12s, box-shadow 0.12s;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.4);

  &:hover {
    transform: scale(1.08);
    box-shadow: 0 0 0 4px #fff, 0 10px 22px rgba(0, 0, 0, 0.5);
  }
`;

/* =======================
   BANNER, VOO E ONDA
======================= */

export const Banner = styled.div`
  position: absolute;
  left: 50%;
  top: 6%;
  z-index: 30;
  display: flex;
  align-items: center;
  gap: 10px;
  max-width: 92vw;
  padding: 12px 24px;
  border-radius: 999px;
  font-size: clamp(15px, 2.2vw, 22px);
  font-weight: 900;
  text-align: center;
  color: #fff;
  background: ${({ $fundo }) => $fundo || "rgba(10, 20, 14, 0.85)"};
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45), 0 0 0 2px rgba(255,255,255,0.25);
  pointer-events: none;
  animation: ${bannerEntra} ${({ $duracao }) => $duracao}ms ease both;

  svg {
    flex-shrink: 0;
    font-size: 1.3em;
  }
`;

export const Voadora = styled.div`
  position: fixed;
  z-index: 40;
  pointer-events: none;
  animation: ${voar} var(--dur) cubic-bezier(.35,.0,.25,1) var(--delay) both;
  filter: drop-shadow(0 12px 14px rgba(0, 0, 0, 0.45));
`;

export const Onda = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  width: 160vmax;
  height: 160vmax;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
  background: radial-gradient(circle, ${({ $cor }) => $cor} 0%, transparent 60%);
  animation: ${onda} 1s ease-out both;
`;

/* =======================
   ÁREA DO JOGADOR
======================= */

export const AreaJogador = styled.section`
  position: relative;
  z-index: 5;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 12px 10px;
`;

export const BarraTempo = styled.div`
  width: min(560px, 80vw);
  height: 8px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.35);
  overflow: hidden;
  margin-bottom: 8px;
  opacity: ${({ $visivel }) => ($visivel ? 1 : 0)};
  transition: opacity 0.3s;

  div {
    height: 100%;
    border-radius: 999px;
    transition: width 0.1s linear, background 0.3s;
  }
`;

export const LinhaJogador = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 6px;
  padding: 6px 14px 6px 6px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(4px);
  transition: box-shadow 0.3s;

  ${({ $vez }) => $vez && css`
    animation: ${pulsoVez} 1.4s ease-in-out infinite;
  `}

  ${({ $alvo }) => $alvo && css`
    animation: ${pulsoAlvo} 0.8s ease-in-out infinite;
  `}

  strong {
    font-size: 15px;
    font-weight: 800;
  }
`;

export const Mao = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  min-height: ${({ $t }) => $t * 1.5 + 44}px;
  padding-top: 24px;
  padding-bottom: 20px;
  max-width: 100%;
`;

export const SlotCarta = styled.div`
  transform-origin: 50% 160%;
  transition: transform 0.25s ease, margin 0.25s ease;
  position: relative;

  &:hover {
    z-index: 10;
  }
`;

export const MaoVazia = styled.div`
  height: 100%;
  display: flex;
  align-items: center;
  opacity: 0.7;
  font-weight: 700;
`;

/* =======================
   MODAIS
======================= */

export const CodigoGrande = styled.button`
  width: 100%;
  margin: 6px 0 16px;
  padding: 14px;
  border-radius: 16px;
  border: 2px dashed #b9c7be;
  background: #f1f6f3;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  transition: background 0.15s, border-color 0.15s;

  &:hover {
    background: #e7f2eb;
    border-color: #1f9d55;
  }

  small {
    font-size: 12px;
    font-weight: 700;
    color: #5b6b61;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  b {
    font-family: ui-monospace, "Cascadia Code", Consolas, monospace;
    font-size: 38px;
    letter-spacing: 8px;
    color: #1c2620;
  }
`;

export const ListaJogadores = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 18px;

  li {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 12px 8px 8px;
    border-radius: 14px;
    background: #eef3f0;
    font-weight: 700;
  }

  li span {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  em {
    font-style: normal;
    font-size: 12px;
    font-weight: 800;
    padding: 3px 9px;
    border-radius: 999px;
    background: #ffe9a8;
    color: #7a5600;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
`;

export const Aguardando = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px;
  border-radius: 14px;
  background: #eef3f0;
  font-weight: 700;
  color: #44564a;

  &::before {
    content: "";
    width: 16px;
    height: 16px;
    border-radius: 50%;
    border: 3px solid #b9c7be;
    border-top-color: #1f9d55;
    animation: ${girar} 0.8s linear infinite;
  }
`;

export const Acoes = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;

  button {
    width: 100%;
  }
`;

export const Trofeu = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  margin: 8px 0 20px;
  text-align: center;

  svg {
    font-size: 64px;
    color: #f5b700;
    filter: drop-shadow(0 6px 10px rgba(245, 183, 0, 0.4));
  }

  h3 {
    font-size: 26px;
    font-weight: 900;
  }

  p {
    color: #5b6b61;
    font-weight: 600;
  }
`;

export const CampoConfig = styled.label`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 18px;
  font-weight: 700;

  div {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  input[type="range"] {
    flex: 1;
    accent-color: #1f9d55;
  }

  output {
    min-width: 44px;
    text-align: right;
    font-variant-numeric: tabular-nums;
    color: #5b6b61;
  }
`;

export const Alternar = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
  padding: 12px 14px;
  border-radius: 14px;
  border: none;
  background: #eef3f0;
  font-size: 15px;
  font-weight: 700;
  color: #1c2620;
  cursor: pointer;

  span:last-child {
    width: 46px;
    height: 26px;
    border-radius: 999px;
    background: ${({ $ligado }) => ($ligado ? "#1f9d55" : "#b9c7be")};
    position: relative;
    transition: background 0.2s;

    &::after {
      content: "";
      position: absolute;
      top: 3px;
      left: ${({ $ligado }) => ($ligado ? "23px" : "3px")};
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: #fff;
      transition: left 0.2s;
    }
  }
`;

/* =======================
   BOTÕES DUO / CONTESTAR
======================= */

const surgirBotao = keyframes`
  0% { transform: translate(-50%, 30px) scale(0.6); opacity: 0; }
  70% { transform: translate(-50%, -4px) scale(1.06); opacity: 1; }
  100% { transform: translate(-50%, 0) scale(1); opacity: 1; }
`;

const pulsarBotao = keyframes`
  0%, 100% { box-shadow: 0 8px 22px rgba(0,0,0,0.45), 0 0 0 0 var(--brilho); }
  50% { box-shadow: 0 8px 22px rgba(0,0,0,0.45), 0 0 0 12px transparent; }
`;

const botaoFlutuante = css`
  position: absolute;
  left: 50%;
  z-index: 30;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 3px solid #fff;
  border-radius: 999px;
  font-weight: 900;
  cursor: pointer;
  white-space: nowrap;
  text-shadow: 0 2px 2px rgba(0,0,0,0.25);
  animation: ${surgirBotao} 0.35s cubic-bezier(.2,.9,.3,1.2) both, ${pulsarBotao} 1s ease-in-out 0.35s infinite;

  &:active { filter: brightness(0.92); }
`;

export const BotaoDuo = styled.button`
  ${botaoFlutuante}
  --brilho: rgba(255, 210, 0, 0.8);
  bottom: calc(100% + 6px);
  padding: 10px 30px;
  font-size: 28px;
  letter-spacing: 4px;
  color: #1c2620;
  background: linear-gradient(180deg, #ffe066, #f5b700);
`;

export const BotaoContestar = styled.button`
  ${botaoFlutuante}
  --brilho: rgba(239, 68, 68, 0.85);
  bottom: 76px;
  padding: 10px 22px;
  font-size: 18px;
  color: #fff;
  background: linear-gradient(180deg, #ff5a5a, #c62828);

  small {
    font-size: 12px;
    font-weight: 700;
    opacity: 0.9;
  }
`;
