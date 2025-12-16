import CryptoJS from 'crypto-js';

const SECRET_FALLBACK = 'EVU3_SECRET_LOCAL_ONLY';

export function encryptJson(data: unknown, secret = SECRET_FALLBACK): string {
  const plaintext = JSON.stringify(data);
  return CryptoJS.AES.encrypt(plaintext, secret).toString();
}

export function decryptJson<T>(ciphertext: string, secret = SECRET_FALLBACK): T {
  const bytes = CryptoJS.AES.decrypt(ciphertext, secret);
  const plaintext = bytes.toString(CryptoJS.enc.Utf8);
  if (!plaintext) throw new Error('No se pudo descifrar (secret inválido o datos corruptos)');
  return JSON.parse(plaintext) as T;
}
