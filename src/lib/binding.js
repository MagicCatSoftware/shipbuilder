// Extremely small binding helper:
// Supports {{path}} placeholders, with special `item` for repeaters.
export function resolveTemplate(str, ctx) {
  if (typeof str !== "string") return str;
  return str.replace(/\{\{\s*([^\}]+)\s*\}\}/g, (_, path) => {
    const v = getByPath(ctx, path.trim());
    return v == null ? "" : String(v);
  });
}

export function getByPath(obj, path) {
  if (!path) return undefined;
  const parts = path.split(".");
  let cur = obj;
  for (const p of parts) {
    if (cur == null) return undefined;
    cur = cur[p];
  }
  return cur;
}

export function setByPath(obj, path, value) {
  const parts = path.split(".");
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const k = parts[i];
    if (typeof cur[k] !== "object" || cur[k] === null) cur[k] = {};
    cur = cur[k];
  }
  cur[parts[parts.length - 1]] = value;
}
