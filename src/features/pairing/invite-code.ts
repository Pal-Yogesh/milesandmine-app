export const CODE_LENGTH = 8;

/** Shows a code in two halves, which are easier to read and type: "ABCD-2345". */
export function formatInviteCode(text: string): string {
  const code = text
    .toUpperCase()
    .replace(/[^0-9A-Z]/g, '')
    .slice(0, CODE_LENGTH);
  return code.length > 4 ? `${code.slice(0, 4)}-${code.slice(4)}` : code;
}

export function isCompleteCode(text: string): boolean {
  return text.replace('-', '').length === CODE_LENGTH;
}
