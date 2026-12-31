export function newToken(): string {
  // 16 random bytes provide 128 bits of entropy, making recipient tokens impractical to guess.
  const bytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(bytes);
  return Buffer.from(bytes).toString("base64url");
}
