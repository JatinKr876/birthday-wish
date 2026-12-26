/**
 * Pure-JS PBKDF2-HMAC-SHA256 + SHA-256 CTR + HMAC-SHA256 vault decryption.
 * Works across localhost, LAN HTTP, and HTTPS without exposing secrets.
 */

const K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1,
  0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
  0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786,
  0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147,
  0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
  0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
  0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a,
  0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
  0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

export function sha256(bytes) {
  const len = bytes.length;
  const bitLen = len * 8;
  const paddedLen = Math.ceil((len + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[len] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const w = new Uint32Array(64);
  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 =
        ((w[i - 15] >>> 7) | (w[i - 15] << 25)) ^
        ((w[i - 15] >>> 18) | (w[i - 15] << 14)) ^
        (w[i - 15] >>> 3);
      const s1 =
        ((w[i - 2] >>> 17) | (w[i - 2] << 15)) ^
        ((w[i - 2] >>> 19) | (w[i - 2] << 13)) ^
        (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let i = 0; i < 64; i++) {
      const S1 =
        ((e >>> 6) | (e << 26)) ^
        ((e >>> 11) | (e << 21)) ^
        ((e >>> 25) | (e << 7));
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 =
        ((a >>> 2) | (a << 30)) ^
        ((a >>> 13) | (a << 19)) ^
        ((a >>> 22) | (a << 10));
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  const out = new Uint8Array(32);
  const outView = new DataView(out.buffer);
  [h0, h1, h2, h3, h4, h5, h6, h7].forEach((val, idx) =>
    outView.setUint32(idx * 4, val, false)
  );
  return out;
}

export function hmacSha256(key, data) {
  let k = key;
  if (k.length > 64) k = sha256(k);
  const paddedKey = new Uint8Array(64);
  paddedKey.set(k);

  const oPad = new Uint8Array(64 + data.length);
  const iPad = new Uint8Array(64 + data.length);
  for (let i = 0; i < 64; i++) {
    oPad[i] = paddedKey[i] ^ 0x5c;
    iPad[i] = paddedKey[i] ^ 0x36;
  }
  iPad.set(data, 64);
  const inner = sha256(iPad);
  const outer = new Uint8Array(64 + 32);
  outer.set(oPad.subarray(0, 64));
  outer.set(inner, 64);
  return sha256(outer);
}

export function pbkdf2Sha256(passwordBytes, saltBytes, iterations, keyLen) {
  const blocks = Math.ceil(keyLen / 32);
  const derived = new Uint8Array(blocks * 32);
  const input = new Uint8Array(saltBytes.length + 4);
  input.set(saltBytes);

  for (let b = 1; b <= blocks; b++) {
    input[saltBytes.length] = (b >>> 24) & 0xff;
    input[saltBytes.length + 1] = (b >>> 16) & 0xff;
    input[saltBytes.length + 2] = (b >>> 8) & 0xff;
    input[saltBytes.length + 3] = b & 0xff;

    let u = hmacSha256(passwordBytes, input);
    const t = new Uint8Array(u);
    for (let i = 1; i < iterations; i++) {
      u = hmacSha256(passwordBytes, u);
      for (let j = 0; j < 32; j++) {
        t[j] ^= u[j];
      }
    }
    derived.set(t, (b - 1) * 32);
  }
  return derived.subarray(0, keyLen);
}

export function fromHex(hex) {
  const arr = new Uint8Array(hex.length / 2);
  for (let i = 0; i < arr.length; i++) {
    arr[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return arr;
}

export function toHex(bytes) {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function xorStream(key, iv, data) {
  const out = new Uint8Array(data.length);
  const counterInput = new Uint8Array(key.length + iv.length + 4);
  counterInput.set(key, 0);
  counterInput.set(iv, key.length);

  let offset = 0;
  let block = 0;
  while (offset < data.length) {
    counterInput[key.length + iv.length] = (block >>> 24) & 0xff;
    counterInput[key.length + iv.length + 1] = (block >>> 16) & 0xff;
    counterInput[key.length + iv.length + 2] = (block >>> 8) & 0xff;
    counterInput[key.length + iv.length + 3] = block & 0xff;

    const streamBlock = sha256(counterInput);
    const take = Math.min(32, data.length - offset);
    for (let i = 0; i < take; i++) {
      out[offset + i] = data[offset + i] ^ streamBlock[i];
    }
    offset += take;
    block += 1;
  }
  return out;
}

export function decryptVault(vault, passwordInput) {
  const clean = String(passwordInput || '').trim();
  if (!clean) return null;

  const encoder = new TextEncoder();
  const pwBytes = encoder.encode(clean);
  const salt = fromHex(vault.salt);
  const iv = fromHex(vault.iv);
  const ciphertext = fromHex(vault.ciphertext);

  // Derive 64 bytes: 32-byte encryption key + 32-byte MAC key
  const master = pbkdf2Sha256(pwBytes, salt, vault.iterations, 64);
  const encKey = master.subarray(0, 32);
  const macKey = master.subarray(32, 64);

  // Verify HMAC-SHA256(iv || ciphertext) in constant time
  const macData = new Uint8Array(iv.length + ciphertext.length);
  macData.set(iv, 0);
  macData.set(ciphertext, iv.length);
  const expectedMac = toHex(hmacSha256(macKey, macData));

  if (expectedMac.length !== vault.mac.length) return null;
  let diff = 0;
  for (let i = 0; i < expectedMac.length; i++) {
    diff |= expectedMac.charCodeAt(i) ^ vault.mac.charCodeAt(i);
  }
  if (diff !== 0) return null;

  const plaintext = xorStream(encKey, iv, ciphertext);
  const jsonStr = new TextDecoder().decode(plaintext);
  return JSON.parse(jsonStr);
}
