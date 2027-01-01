export function readLocal(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch { return fallback; }
}
export function writeLocal(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* browsers may disable storage */ }
}
export const itemId = item => String(item?.productId?._id ?? item?.productId ?? item?._id ?? item?.id ?? "");
