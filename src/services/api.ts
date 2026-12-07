import axios from "axios";
import { mostrarToast } from "./toast";
import { tocar } from "./sons";

export const api = axios.create({
  baseURL: import.meta.env.VITE_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("Erro nao tratado:", error.response?.data || error.message);
    const message =
      error.response?.data?.erro ||
      error.response?.data?.message ||
      (typeof error.response?.data === "string" ? error.response.data : null) ||
      (error.code === "ERR_NETWORK" ? "Sem conexão com o servidor" : error.message) ||
      "Erro inesperado";
    tocar("erro");
    mostrarToast(String(message), "erro");
    return Promise.reject(error);
  }
);

api.interceptors.request.use((config) => {
  const codigoJogador = sessionStorage.getItem("codigoJogador");

  if (codigoJogador) {
    config.headers["codigoJogador"] = codigoJogador;
  }

  return config;
});
