// Database columns are snake_case; the app uses camelCase.
const mapKeys = (obj, fn) => Object.fromEntries(Object.entries(obj).map(([k, v]) => [fn(k), v]));

export const fromRow = (row) => mapKeys(row, (k) => k.replace(/_([a-z])/g, (_, c) => c.toUpperCase()));
export const toRow = (obj) => mapKeys(obj, (k) => k.replace(/[A-Z]/g, (c) => "_" + c.toLowerCase()));
