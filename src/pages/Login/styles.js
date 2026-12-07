import styled, { keyframes } from "styled-components";

const flutuar = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
`;

const surgir = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const Container = styled.div`
  min-height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
  overflow: hidden;
`;

export const Conteudo = styled.div`
  width: min(420px, 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: ${surgir} 0.5s ease both;
`;

export const Logo = styled.div`
  position: relative;
  height: 170px;
  width: 260px;
  margin-bottom: 4px;
  animation: ${flutuar} 4s ease-in-out infinite;

  & > div {
    position: absolute;
    left: 50%;
    bottom: 18px;
    transform-origin: 50% 130%;
  }
`;

export const Titulo = styled.h1`
  position: absolute;
  left: 50%;
  bottom: -6px;
  transform: translateX(-50%) rotate(-4deg);
  z-index: 5;
  font-family: "Arial Black", Impact, system-ui, sans-serif;
  font-weight: 900;
  font-style: italic;
  font-size: 76px;
  line-height: 1;
  letter-spacing: -2px;
  color: #ffd400;
  -webkit-text-stroke: 3px #7a0000;
  text-shadow: 4px 5px 0 #000, 0 0 30px rgba(255, 212, 0, 0.35);
`;

export const Subtitulo = styled.p`
  margin: 14px 0 22px;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 700;
  text-align: center;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
`;

export const Painel = styled.div`
  width: 100%;
  padding: 22px;
  border-radius: 24px;
  background: linear-gradient(180deg, #ffffff 0%, #f3f6f4 100%);
  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.45);
  position: relative;
  overflow: hidden;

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

export const Rotulo = styled.label`
  display: block;
  margin: 4px 0 8px;
  font-size: 13px;
  font-weight: 800;
  color: #44564a;
  text-transform: uppercase;
  letter-spacing: 0.6px;
`;

export const Campo = styled.input`
  width: 100%;
  height: 52px;
  padding: 0 16px;
  border-radius: 14px;
  border: 2px solid #d5dfd8;
  background: #fff;
  font-size: 17px;
  font-weight: 700;
  color: #1c2620;
  transition: border-color 0.15s, box-shadow 0.15s;

  &::placeholder {
    color: #9aaba0;
    font-weight: 600;
  }

  &:focus {
    outline: none;
    border-color: #1f9d55;
    box-shadow: 0 0 0 4px rgba(31, 157, 85, 0.18);
  }

  &:disabled {
    background: #eef3f0;
  }
`;

export const CampoCodigo = styled(Campo)`
  flex: 1;
  min-width: 0;
  font-family: ui-monospace, "Cascadia Code", Consolas, monospace;
  text-transform: uppercase;
  letter-spacing: 6px;
  text-align: center;

  &::placeholder {
    letter-spacing: 1px;
    font-family: system-ui, sans-serif;
    text-transform: none;
  }
`;

export const Linha = styled.div`
  display: flex;
  gap: 10px;
`;

export const Divisor = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 20px 0 14px;
  color: #8a9a90;
  font-size: 13px;
  font-weight: 700;

  &::before,
  &::after {
    content: "";
    flex: 1;
    height: 1px;
    background: #d5dfd8;
  }
`;

export const Bloco = styled.div`
  margin-top: 16px;
  opacity: ${({ $desativado }) => ($desativado ? 0.45 : 1)};
  pointer-events: ${({ $desativado }) => ($desativado ? "none" : "auto")};
  transition: opacity 0.2s;

  button {
    width: 100%;
  }
`;

export const Rodape = styled.p`
  margin-top: 18px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
  text-align: center;
`;
