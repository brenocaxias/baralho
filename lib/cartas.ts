export const TOTAL_CARTAS = 36;

// Converte o id da URL em número, ou null se não for uma carta existente.
export function lerIdCarta(valor: string): number | null {
  if (!/^\d+$/.test(valor)) return null;
  const id = Number(valor);
  return id >= 1 && id <= TOTAL_CARTAS ? id : null;
}
