/**
 * The implementation-risk column.
 *
 * Not editorial judgement. Every row names something an implementation of that
 * scheme has actually had to deal with, and points at the lab that demonstrates
 * it — because "high complexity" as a bare adjective is the kind of claim a
 * table can carry for years without anyone noticing it stopped being true.
 *
 * This column exists precisely because the rest of the page cannot see it. A
 * size is derived, a timing is measured, a round trip is checked — and not one
 * of those three can tell you that a sampler leaks the key through power draw.
 * That gap is this lab's negative claim, and the column is where the gap is
 * made visible rather than left as an absence.
 */

export interface RiskRow {
  /** Which family or scheme the risk belongs to. */
  subject: string;
  /** One line naming the risk. */
  risk: string;
  /** The detail a reader needs to take it seriously. */
  detail: string;
  /** Where to go and see it: fleet labs and primary research. */
  evidence: readonly { label: string; href: string }[];
  /**
   * Set where this page's own output is part of the evidence. The SLH-DSA row
   * is the shape every row should aspire to: the derivation log above supplies
   * the measurement that makes the claim checkable here and now.
   */
  measuredHere?: string;
}

const lab = (slug: string, label: string): { label: string; href: string } => ({
  label,
  href: `https://systemslibrarian.github.io/crypto-lab-${slug}/`,
});

export const RISK_ROWS: readonly RiskRow[] = [
  {
    subject: 'Falcon / FN-DSA',
    risk: 'Precision-sensitive Gaussian sampler; side-channel assurance is implementation-specific.',
    detail:
      'The implementation measured here uses floating-point Gaussian sampling. A preprint received 9 October 2026 and last revised 5 November 2026 reports fixed-point Falcon-512/1024 signing on Cortex-M4 (ePrint 2026/2431), with precision and memory tradeoffs. That signer is not evaluated here, and fixed point alone does not certify side-channel resistance. The chooser therefore retains its conservative exclusion. A separate preprint reports power-trace key recovery against PQClean Falcon signing on Cortex-M4 (ePrint 2026/2124).',
    evidence: [lab('falcon-seal', 'Falcon Seal — the sampler exhibit'), lab('pq-families', 'PQ Families'), { label: 'Flying, Not Floating: Precise Fixed-Point Falcon on Embedded Processors — preprint, received 9 October 2026, revised 5 November 2026', href: 'https://eprint.iacr.org/2026/2431' }],
  },
  {
    subject: 'SLH-DSA',
    risk: 'Signing cost and physical implementation leakage.',
    detail:
      'SLH-DSA needs no state and its mathematical security relies on hash-function properties, not a lattice assumption. A 4 November 2026 preprint reports non-profiled power analysis of all six SHA-2 parameter sets on a measured Cortex-M4 implementation, using 5,000 traces per seed. Its recovery rates are conditional stage results with preceding secret values supplied, not end-to-end full-seed recovery rates. This does not show a break of the hash-based scheme or this browser implementation. Separately, the `s` sets trade smaller signatures for signing time measured here in hundreds of milliseconds to seconds.',
    evidence: [lab('pq-families', 'PQ Families'), lab('sphincs-ledger', 'SPHINCS+ Ledger'), { label: 'SHA-2 SLH-DSA power analysis — preprint, 4 November 2026', href: 'https://eprint.iacr.org/2026/2753' }],
    measuredHere:
      'The derivation log on this page timed every one of those signatures in your browser. Compare an SLH-DSA `s` row with the `f` row beside it.',
  },
  {
    subject: 'ML-KEM',
    risk: 'ML-KEM validates inputs before implicit rejection.',
    detail:
      'FIPS 203 requires the interface to reject inputs of the wrong type or length. After input validation, a ciphertext that fails the internal consistency check yields a pseudorandom key without revealing that decision. The fixture shows one correctly sized modified ciphertext.',
    evidence: [lab('kem-trap', 'KEM Trap — its whole subject'), { label: 'FIPS 203 §6.3 and Algorithm 18', href: 'https://doi.org/10.6028/NIST.FIPS.203' }],
    measuredHere:
      'Demonstrated on this page: "What this table cannot see" corrupts one ciphertext byte and decapsulates it.',
  },
  {
    subject: 'ML-KEM',
    risk: 'KyberSlash — division by q leaks through timing.',
    detail:
      'Reference implementations divided by the modulus q = 3329 in `poly_tomsg` and `poly_compress`. Where the division is not constant-time, the timing depends on secret data and the secret key can be recovered. Patched widely in 2024; the shape of the bug — an innocuous-looking division on a secret — is the transferable lesson.',
    evidence: [lab('kyberslash', 'KyberSlash'), lab('pq-families', 'PQ Families')],
  },
];

/** The cross-links out. The chooser answers *which one* and hands off every *why*. */
export const RELATED_DEMOS: readonly { label: string; href: string; why: string }[] = [
  { ...lab('pq-families', 'PQ Families'), why: 'Why lattices won, and the five-family landscape these rows sit inside.' },
  { ...lab('falcon-seal', 'Falcon Seal'), why: 'Falcon’s sampler, and why its signatures are variable-length.' },
  { ...lab('dilithium-seal', 'Dilithium Seal'), why: 'ML-DSA in depth, and the Round-3-versus-FIPS-204 distinction behind rows 1 and 2 of the misquote panel.' },
  { ...lab('hybrid-guide', 'Hybrid Guide'), why: 'Whether to go hybrid at all, and the migration timeline.' },
  { ...lab('kem-trap', 'KEM Trap'), why: 'ML-KEM implicit rejection — what integrations do with the silence.' },
  { ...lab('kyberslash', 'KyberSlash'), why: 'The timing leak, in the code that had it.' },
];
