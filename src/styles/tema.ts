// Paleta visual das cores do jogo (as chaves são os valores usados pelo servidor)
export const TEMAS = {
  "#D72600": { cor: "#D72600", nome: "Vermelho", base: "#e53935", claro: "#ff7a6b", escuro: "#9e0b0b" },
  "#0956BF": { cor: "#0956BF", nome: "Azul", base: "#1e6fd9", claro: "#6aa8ff", escuro: "#0a3f91" },
  "#379711": { cor: "#379711", nome: "Verde", base: "#2e9e3a", claro: "#73d86f", escuro: "#11661c" },
  "#ECD407": { cor: "#ECD407", nome: "Amarelo", base: "#f5c400", claro: "#ffe866", escuro: "#a57f00" },
} as const;

const PRETO = { cor: "#000", nome: "Coringa", base: "#222", claro: "#444", escuro: "#000" };

export const CORES_JOGO = Object.keys(TEMAS) as (keyof typeof TEMAS)[];

export function temaDaCor(cor?: string) {
  return (cor && (TEMAS as any)[cor]) || PRETO;
}

// Cor estável a partir do nick, para o avatar
export function corDoJogador(nick = "") {
  let h = 0;
  for (const c of nick) h = (h * 31 + c.charCodeAt(0)) % 360;
  return `hsl(${h}, 65%, 48%)`;
}
