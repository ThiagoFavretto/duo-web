import { useEffect, useState } from "react";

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

export function corDoTempo(fracao) {
  if (fracao > 0.5) return "#4ade80";
  if (fracao > 0.25) return "#facc15";
  return "#ef4444";
}
