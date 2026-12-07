import { api } from "./api";

export async function comecarService(codigoSala: string) {
  const response = await api.get(`/game/comecar/${codigoSala}`);
  return response.data;
}

export async function jogarCarta(codigoSala: string, carta: any) {
  const response = await api.post("/game/jogarCarta", { codigoSala, carta });
  return response.data;
}

export async function escolherCorService(codigoSala: string, cor: string) {
  const response = await api.post("/game/escolherCor", { codigoSala, cor });
  return response.data;
}

export async function duoService(codigoSala: string) {
  const response = await api.post("/game/duo", { codigoSala });
  return response.data;
}

export async function contestarService(codigoSala: string) {
  const response = await api.post("/game/contestar", { codigoSala });
  return response.data;
}

export async function comprarCartaService(codigoSala: string) {
  const response = await api.get(`/game/comprarCarta/${codigoSala}`);
  return response.data;
}
