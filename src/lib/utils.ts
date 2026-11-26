/** Mix a hex colour toward black (amount < 0) or white (amount > 0). */
export function shade(hex: string, amount: number): string {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const t = amount < 0 ? 0 : 255;
  const p = Math.abs(amount);
  const mix = (c: number) => Math.round((t - c) * p + c);
  return "#" + [mix(r), mix(g), mix(b)].map((v) => v.toString(16).padStart(2, "0")).join("");
}

export const money = (n: number) =>
  "$" + (Number.isInteger(n) ? n.toLocaleString("en-US") : n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));

export const productUrl = (id: string) => `/products/${id}/`;
export const guideUrl = (id: string) => `/guides/${id}/`;
export const categoryUrl = (id: string) => `/category/${id}/`;

export const buildMonth = new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" });
