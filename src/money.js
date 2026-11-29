// Precios de entrada en la moneda del lugar: fee.yen (Japón), fee.eur (Europa) o fee.brl (Brasil).
export const feeCurrency = (fee) => (fee && fee.eur != null ? 'eur' : fee && fee.brl != null ? 'brl' : 'yen');
export const feeAmount = (fee) => (!fee ? 0 : fee.eur != null ? fee.eur : fee.brl != null ? fee.brl : fee.yen || 0);
export function money(n, currency = 'yen') {
  if (currency === 'eur') {
    const s = Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', ',');
    return `€${s}`;
  }
  if (currency === 'brl') return `R$ ${n.toLocaleString('es-CL')}`;
  return `¥${n.toLocaleString('es-CL')}`;
}
export const feeText = (fee) => money(feeAmount(fee), feeCurrency(fee));
