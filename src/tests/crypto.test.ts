import { decryptJson, encryptJson } from '../services/crypto';

describe('crypto', () => {
  it('encrypt/decrypt roundtrip', () => {
    const secret = 'test_secret';
    const payload = [{ a: 1 }, { b: 'x' }];
    const c = encryptJson(payload, secret);
    const out = decryptJson<typeof payload>(c, secret);
    expect(out).toEqual(payload);
  });

  it('fails with wrong secret', () => {
    const c = encryptJson({ a: 1 }, 'a');
    expect(() => decryptJson(c, 'b')).toThrow();
  });
});
