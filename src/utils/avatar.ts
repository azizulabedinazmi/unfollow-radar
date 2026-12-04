// Private build: avatars are drawn locally as an inline SVG data: URL.
// The original used api.dicebear.com, which sent every whitelisted username (and your IP) to a third party.
export const localAvatar = (seed: string): string => {
  const clean = (seed || "?").replace(/[^A-Za-z0-9]/g, "");
  const initials = (clean.slice(0, 2) || "?").toUpperCase();
  let hash = 0;
  for (const ch of seed || "") hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100">` +
    `<rect width="100" height="100" rx="50" fill="hsl(${hash % 360},45%,35%)"/>` +
    `<text x="50" y="50" dy="0.35em" text-anchor="middle" font-family="Verdana,sans-serif" font-size="40" font-weight="700" fill="#fff">${initials}</text>` +
    `</svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
};
