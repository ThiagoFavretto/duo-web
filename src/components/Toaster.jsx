import { useEffect, useState } from "react";
import styled, { keyframes } from "styled-components";

const entrar = keyframes`
  from { opacity: 0; transform: translateY(-16px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const Pilha = styled.div`
  position: fixed;
  top: 16px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 100;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  pointer-events: none;
`;

const Toast = styled.div`
  padding: 11px 18px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 14px;
  color: #fff;
  background: ${({ $tipo }) =>
    $tipo === "erro" ? "rgba(198, 40, 40, 0.95)" : $tipo === "sucesso" ? "rgba(31, 157, 85, 0.95)" : "rgba(20, 30, 25, 0.92)"};
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
  animation: ${entrar} 0.25s ease both;
`;

let proximoId = 0;

export function Toaster() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    function aoReceber(e) {
      const id = ++proximoId;
      setToasts((prev) => [...prev.slice(-2), { id, ...e.detail }]);
      setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 2800);
    }

    window.addEventListener("duo-toast", aoReceber);
    return () => window.removeEventListener("duo-toast", aoReceber);
  }, []);

  return (
    <Pilha>
      {toasts.map((t) => (
        <Toast key={t.id} $tipo={t.tipo}>{t.mensagem}</Toast>
      ))}
    </Pilha>
  );
}
