import { useEffect, useState } from "react";

// O cronômetro só aparece nos últimos 5 segundos da jogada
export const JANELA_VISIVEL = 5000;

// Milissegundos restantes até `prazo` (timestamp local), atualizado a cada 100ms
export function useRestante(prazo) {
  const [agora, setAgora] = useState(() => Date.now());

  useEffect(() => {
    if (!prazo) return;
    const t = setInterval(() => setAgora(Date.now()), 100);
    return () => clearInterval(t);
  }, [prazo]);

  return prazo ? Math.max(0, prazo - agora) : 0;
}

// Estado do cronômetro visível: escondido até faltar JANELA_VISIVEL
export function useCronometro(ativo, prazo) {
  const restante = useRestante(ativo ? prazo : null);
  const visivel = !!(ativo && prazo && restante <= JANELA_VISIVEL);
  const fracao = visivel ? Math.min(1, restante / JANELA_VISIVEL) : 0;
  return { restante, visivel, fracao };
}

export function corDoTempo(fracao) {
  if (fracao > 0.5) return "#4ade80";
  if (fracao > 0.25) return "#facc15";
  return "#ef4444";
}
