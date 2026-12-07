export type TipoToast = "erro" | "info" | "sucesso";

export function mostrarToast(mensagem: string, tipo: TipoToast = "info") {
  window.dispatchEvent(new CustomEvent("duo-toast", { detail: { mensagem, tipo } }));
}
