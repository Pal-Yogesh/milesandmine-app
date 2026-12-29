export const MIN_PASSWORD_LENGTH = 8;

/** Catches typing mistakes only. Firebase decides whether an address is acceptable. */
export function isEmail(value: string): boolean {
  return /^\S+@\S+\.\S+$/.test(value.trim());
}
