/**
 * Measure the library buffers produced for a sample key exchange and signature.
 *
 * The four components are a KEM public key, KEM ciphertext, signature public
 * key, and signature on the fixed demonstration message. Their concatenation
 * illustrates how primitive sizes vary. It does not serialize a TLS handshake:
 * TLS can use different key encodings and constrains negotiable groups and
 * signature schemes. Record framing, negotiation and certificates are outside
 * this calculation.
 */

import { KEMS, SIGNERS, DERIVATION_MESSAGE } from '../derive/adapters';
import { SCHEMES_BY_ID } from '../derive/schemes';

export interface HandshakePart {
  /** The role this raw buffer plays in the demonstration. */
  message: string;
  /** What the object is. */
  what: string;
  /** Read off the real buffer. */
  bytes: number;
}

export interface HandshakeCost {
  kemId: string;
  kemLabel: string;
  sigId: string;
  sigLabel: string;
  parts: HandshakePart[];
  /**
   * The length of the ACTUAL concatenation of the four buffers — not a sum of
   * the four numbers above. They agree, necessarily; the point is which one the
   * page computed. `sumOfParts` is carried beside it so the claims suite can
   * check that what is printed as the total is the total of what is printed as
   * the parts, which is the cross-check that catches a renderer, not the maths.
   */
  totalBytes: number;
  sumOfParts: number;
  /** True when the signature scheme's length varies, so this total is one draw. */
  signatureVariable: boolean;
}

/** Joins buffers end to end. The result's `.length` is the measurement. */
export function concatBytes(chunks: readonly Uint8Array[]): Uint8Array {
  let total = 0;
  for (const c of chunks) total += c.length;
  const out = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) {
    out.set(c, offset);
    offset += c.length;
  }
  return out;
}

export function computeHandshake(kemId: string, sigId: string): HandshakeCost {
  const kemScheme = SCHEMES_BY_ID.get(kemId);
  const sigScheme = SCHEMES_BY_ID.get(sigId);
  if (!kemScheme || kemScheme.kind !== 'kem') throw new Error(`not a KEM: ${kemId}`);
  if (!sigScheme || sigScheme.kind !== 'signature') throw new Error(`not a signature scheme: ${sigId}`);

  const kem = KEMS[kemId];
  const signer = SIGNERS[sigId];
  if (!kem) throw new Error(`@noble/post-quantum exports no KEM named ${kemId}`);
  if (!signer) throw new Error(`@noble/post-quantum exports no signer named ${sigId}`);

  const clientKeys = kem.keygen();
  const { cipherText } = kem.encapsulate(clientKeys.publicKey);
  const serverKeys = signer.keygen();
  const signature = signer.sign(DERIVATION_MESSAGE, serverKeys.secretKey);

  // Join the four measured buffers without introducing protocol encoding.
  const buffers = [clientKeys.publicKey, cipherText, serverKeys.publicKey, signature];
  const wire = concatBytes(buffers);

  const parts: HandshakePart[] = [
    { message: 'Client exchange public key', what: ` ${kemScheme.label} public key`, bytes: clientKeys.publicKey.length },
    { message: 'Server exchange ciphertext', what: ` ${kemScheme.label} ciphertext`, bytes: cipherText.length },
    { message: 'Authentication public key', what: `${sigScheme.label} public key`, bytes: serverKeys.publicKey.length },
    { message: 'Demonstration signature', what: `${sigScheme.label} signature`, bytes: signature.length },
  ];

  return {
    kemId,
    kemLabel: kemScheme.label,
    sigId,
    sigLabel: sigScheme.label,
    parts,
    totalBytes: wire.length,
    sumOfParts: parts.reduce((acc, p) => acc + p.bytes, 0),
    signatureVariable: sigScheme.variableLength === true,
  };
}

export interface HybridOverhead {
  hybridId: string;
  hybridLabel: string;
  baseId: string;
  baseLabel: string;
  /** Public key + ciphertext, from real output, for each. */
  hybridBytes: number;
  baseBytes: number;
  overheadBytes: number;
  /** Derived from the two byte counts above; never quoted. */
  overheadPercent: number;
}

/**
 * The hybrid overhead, as a measurement of two byte lengths.
 *
 * "A hybrid costs about 3% more than ML-KEM alone" is quoted widely enough to
 * feel like a fact. Here it is two `keygen()` calls, two `encapsulate()` calls
 * and a division — so if the concatenation ever changed shape, the number would
 * move instead of staying comfortingly familiar.
 */
export function computeHybridOverhead(hybridId: string, baseId: string): HybridOverhead {
  const measure = (id: string): { label: string; bytes: number } => {
    const scheme = SCHEMES_BY_ID.get(id);
    const kem = KEMS[id];
    if (!scheme || !kem) throw new Error(`not a derivable KEM: ${id}`);
    const keys = kem.keygen();
    const { cipherText } = kem.encapsulate(keys.publicKey);
    return { label: scheme.label, bytes: concatBytes([keys.publicKey, cipherText]).length };
  };
  const hybrid = measure(hybridId);
  const base = measure(baseId);
  return {
    hybridId,
    hybridLabel: hybrid.label,
    baseId,
    baseLabel: base.label,
    hybridBytes: hybrid.bytes,
    baseBytes: base.bytes,
    overheadBytes: hybrid.bytes - base.bytes,
    overheadPercent: ((hybrid.bytes - base.bytes) / base.bytes) * 100,
  };
}
