export function fmtDate(d: Date) {
  const k = new Date(d.getTime() + 9 * 3600e3);
  return `${k.getUTCFullYear()}.${String(k.getUTCMonth() + 1).padStart(2, '0')}.${String(k.getUTCDate()).padStart(2, '0')}`;
}
