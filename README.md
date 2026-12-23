# PQ Chooser

**ML-KEM · ML-DSA · FN-DSA/Falcon · SLH-DSA — the post-quantum selection table, with every figure derived in your browser.**

## What It Is

A **chooser** over **nineteen post-quantum parameter sets** across five families, in which no size is typed in. Set what constrains you and it returns up to three candidates to investigate, built entirely from figures it derives by running the algorithms in front of you. Every public-key, ciphertext and signature figure on the page is produced by calling `keygen()`, `encapsulate()` or `sign()` from [`@noble/post-quantum`](https://github.com/paulmillr/noble-post-quantum) 0.7.x in a Web Worker and reading `.length` off what came back. Each matrix row checks a representative valid decapsulation or signature verification. Additional Falcon size samples and wire-calculator buffers are measured separately.

The primitives covered:

- **KEMs** — ML-KEM-512/768/1024 (FIPS 203)
- **Lattice signatures** — ML-DSA-44/65/87 (FIPS 204)
- **Hash-based signatures** — SLH-DSA-SHA2-128/192/256, both `s` and `f` (FIPS 205)
- **NTRU lattice signatures** — Falcon-512 and Falcon-1024, each in **both** its raw compressed and padded encodings (Falcon specification v1.2; FIPS 206 / FN-DSA is still in development)
- **Hybrids** — ML-KEM-768 + X25519, and QSF combiners over ML-KEM-768 + P-256 and ML-KEM-1024 + P-384

Alongside the table: a live benchmark measured against **X25519, ECDSA P-256 and RSA-2048** by the same harness in the same run; a calculator for raw key-exchange and signature buffers; a panel of five commonly misquoted figures that the page's own output contradicts; and an implementation-risk column that points at the demo which shows each risk.

**The teaching subject here is comparison and derivation, not a primitive.** Nothing cryptographic is hand-rolled: the point is precisely that every number comes from a real library rather than from a table, so hand-rolling the primitives would undermine the claim rather than support it. What *is* written here is the derivation harness, the scheduling, the wire accounting and the honesty rules.

**Security model:** none. There is no adversary, no secret to protect and no protocol being run. Every key this page generates lives for milliseconds inside a worker and is never persisted, transmitted or shown. **Not production cryptography — a teaching demo.**

### Why derive figures that are already correct?

A fleet-wide audit checked every hardcoded ML-KEM, ML-DSA, Falcon and SLH-DSA size across 212 repositories against FIPS 203, 204, 205 and Falcon v1.2, and found **zero mismatches**. The numbers in this suite were right.

Being right is not the same as being *derived*. Three labs printed Falcon-512's signature size as a bare integer beside ML-DSA-44's and SLH-DSA-128s's. All three numbers were accurate — but the Falcon figure is the **padded** encoding, and raw compressed Falcon-512 signatures vary from one signature to the next. Nothing in a row of integers could say which of the three was a range.

A derived figure gets that distinction for free. The padded and unpadded Falcon variants are separate library exports, so a table that calls both **shows** the difference instead of asserting it. That is the argument for this lab, and the table is it.

## Exhibits

0. **The chooser** — pick key exchange or signatures, set what constrains you (NIST category floor, wire budget, signing and verification frequency, hybrid requirement, whether the signing key is somewhere an attacker can measure), and get a **two- or three-item shortlist**. Each candidate carries why it survived, the derived bytes behind it, one thing against it with a link to the demo that shows it, and — before the benchmark has run — an explicit statement that device speed is **not** part of the ordering. Every exclusion is listed with its reason, and the panel says what it cannot decide at all: ecosystem support, certification, implementation quality, hardware acceleration, interoperability.
   On the key-exchange track, open **What about HQC?** to see why an important selected KEM is outside both the shortlist and its excluded list. [NIST selected HQC on 11 March 2025](https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization/selected-algorithms) as a code-based complement to ML-KEM, but its FIPS is still forthcoming. This page's installed library does not execute HQC, so it cannot put a published size or timing into its derived matrix or rank HQC against measured rows. The disclosure links to [HQC Vault](https://systemslibrarian.github.io/crypto-lab-hqc-vault/) for a separate demonstration; neither lab alone chooses a production KEM.
0b. **The comparison tray** — pin up to three and see them side by side, every cell labelled *derived here*, *measured here* or *no figure*. There is deliberately **no overall score**: the tradeoff is the lesson and one number would hide it behind weights nobody stated.
1. **The matrix** — nineteen rows, filled progressively as the worker finishes each set. States distinct by icon, word and colour: `queued`, `measuring…`, `derived in N ms`, and `no figure` with the reason. A row that has not derived shows **no number** — never the published figure "just until it resolves". On a phone it stacks into one card per scheme rather than a seven-column horizontal scroll, with explicit ARIA roles so the table semantics survive the change.
2. **Two-pass derivation** — the sixteen core sets derive on load in about two seconds; the three SLH-DSA `s` sets, which sign in hundreds of milliseconds to seconds each, wait until you press **Measure the 3 slow SLH-DSA sets**. Until then they say *not measured yet* and why. **Core comparison ready** and **all sets complete** are reported as two different sentences, because they are two different claims eleven seconds apart.
3. **Stop** — start the slow sets and abandon them, and those rows read *not measured, skipped by you*. A set already signing cannot be interrupted; the page says which happened rather than pretending otherwise.
4. **The derivation log** — completion order with the elapsed cost beside each entry and a bar drawn from that figure. An `s` row next to its `f` row is the whole tradeoff in one picture, measured on your device.
5. **Commonly misquoted numbers** — exactly five rows, each with its evidence anchor. Four are settled by this page's own output; the fifth says plainly that it was cited rather than measured.
6. **Claim a size** (break-it-yourself) — type the byte count you believe and let the real library answer. Point it at a set you skipped and the page **refuses** to answer, because the only thing it could answer with is the published constant.
7. **Illustrative library-buffer sizes** — pick a KEM and a signature; the page encapsulates, signs, concatenates the four buffers and reads `.length` off the concatenation. The hybrid overhead is shown as a measurement of two byte counts rather than a quoted percentage.
8. **Benchmarks** — median and p95 for keygen, encapsulate/sign and decapsulate/verify, with the sample count, the measured clock resolution and the full environment printed beside every figure. **Ratios never cross cryptographic roles**: a KEM row is compared with X25519 and a signature row with ECDSA P-256, with RSA-2048 present as a second signature reference, and every ratio names its own baseline. Comparing a signature with a key agreement is arithmetic that is correct and useless.
8b. **Take the run with you** — download it as JSON or CSV (library version, environment, clock resolution, sample counts, which sets were derived and which were not and why, Falcon sample metadata), or copy a link that carries your constraints and pins. The link never carries a derived figure, so the browser at the other end derives its own.
9. **Implementation risk** — four rows naming something an implementation of that scheme has actually had to deal with, each linking to the lab that demonstrates it. Two are evidenced by this page's own output.
10. **What this table cannot see** — the negative-claim fixture. One corrupted ciphertext byte, every check green, and the wrong key in your hand.

## When to Use It

- **Use it** to get a feel for the byte and millisecond trade-offs between post-quantum families before reading the standards, or to check a figure you have been quoted against what a real library produces on your own machine.
- **Use it** to see why "the signature is N bytes" is the wrong shape of sentence for Falcon.
- **Do NOT use it** to choose a scheme for a real deployment. The table cannot see implementation quality, side-channel resistance, library maturity, certification status, hardware support, or anything else that decides a real migration. Its own "Implementation risk" column exists to say so.
- **Do NOT use it** as a hardware benchmark. Every timing is your device, this browser, this run.

## Live Demo

**<https://systemslibrarian.github.io/crypto-lab-pq-chooser/>**

The chooser is the first exhibit, directly under the numbered exhibit strip, and is usable in about two seconds. Then:

- Switch to **Signatures**, set a **tight** wire budget and **rare** signing, and watch the shortlist collapse to one — then tick *the signing key is somewhere an attacker can measure* and inspect the actual exclusions and any unmeasured candidates.
- Switch back to **Key exchange** and open **What about HQC, the other selected KEM?** to see how the lab treats an algorithm it cannot derive or measure.
- Pin two and compare them; every cell says whether it was derived, measured or neither.
- Press **Measure the 3 slow SLH-DSA sets** and watch the matrix finish.
- Open the **derivation log** and compare an `s` row with the `f` row beside it.
- In **Claim a size**, leave the default (ML-DSA-65, 3293 bytes) and press **Check it** — then try a set you skipped.
- Select **Falcon-512** in the buffer calculator and measure twice. A raw signature may have a different length on another draw.
- Run the **benchmark**, and read the environment block under it.
- Press **Corrupt one ciphertext byte and decapsulate**, then press it again on a different byte.

## What Can Go Wrong

Failure paths are named on screen with the actual cause, never swallowed:

| Code | When | What the page does |
|---|---|---|
| `DERIVE_DEFERRED` | The three SLH-DSA `s` sets, before you ask for them | Says *not measured yet* and why, on the row. Never a spec value, never a blank. |
| `DERIVE_SKIPPED` | You started the slow sets and pressed **Stop** | Marks those rows *not measured, skipped by you*. A set already signing cannot be interrupted, and the page says which happened. |
| `DERIVE_FAILED` | A parameter set threw | Renders the library's own message on the row. |
| `WORKER_UNAVAILABLE` | The browser provides no Web Worker | Derives **nothing** and says why on all nineteen rows. Fail-closed: deriving on the main thread would freeze the tab for the whole run. |
| `CLAIM_MALFORMED` | The claim checker got something that is not a whole number of bytes | Says so, and checks nothing. |
| `CLAIM_NOT_DERIVED` | You aimed the claim checker at a set that was skipped or has not derived | **Refuses to answer.** The published figure would settle it instantly, and using it there would undo the only thing this page claims. |
| `CLAIM_CONTRADICTED` | The library does not produce the claimed length | Names what it did produce. |
| `WIRE_NOT_DERIVED` | One of the measured buffers cannot be produced | No total, and the reason. |
| `BENCH_NOT_MEASURED` | RSA-2048 key generation | Deliberately not timed — it is a randomised prime search, so timing it measures luck. The cell says so rather than being dropped. |
| `KEM_NO_FAILURE_CODE` | ML-KEM implicit rejection of a correctly sized ciphertext | Reports that there is **no code to report**. The absence is the exhibit. |

Three further traps this page is built around:

- **A figure that is not yet derived is not displayed.** The temptation to show the spec value "just until it resolves" is strongest exactly where it would do most damage, so the loading state, the skipped state and the no-worker state all hold a reason instead of a number.
- **A stale verdict is retired, not left.** Change the parameter set in the claim checker or the schemes in the handshake panel and the previous answer is replaced by an explicit *RETIRED* notice. Re-selecting the *same* value does not retire a fresh verdict.
- **A range over N samples is not the scheme's bounds.** The Falcon rows say how many signatures they measured and how many distinct lengths those took. Sixteen samples showed nine distinct lengths while this was being written, and wider samples find wider ranges — which is why the page reports what it measured rather than a quoted range.
- **The compressed Falcon encoding is not always the smaller one.** This page's own KAT asserted that a raw signature stays under the padded size, and it flaked about once in seven runs. Measured offline, over 20,000 signatures per scheme (@noble/post-quantum 0.7.1, 40 keys × 500) raw Falcon-512 ran 647–664 B against a padded 666 and never reached it (0 of 20,000), while raw Falcon-1024 ran 1,259–1,284 B against a padded 1,280 and EXCEEDED it in 20 of 20,000 (0.100%). So “compressed is smaller” holds at 512 and breaks at the tail at 1024. Those are **observed ranges, not bounds**: the extremes widened from 648–663 and 1,260–1,283 when the sample grew from 4,000 to 20,000, and they will widen again, so the figure is reported with the sample size that produced it. The test now asserts what was measured rather than what was assumed, and the shortlist uses the fixed-length padded Falcon encoding. The raw row remains available in the matrix. Separately, the page derives its own range live in your browser from `FALCON_SAMPLES` signatures per row — that number is this run, not the offline study. Whether a spec-conformant signer would reject an over-padded signature rather than emit it is a question about the library, and this page does not answer it.

### What this does NOT prove

Stated on the page as well as here:

- **A device benchmark is not a security ranking.** The fastest row is not the safest.
- **Smaller is not safer.** The size columns are a deployment constraint, not a strength ordering — and the NIST categories do not line up across schemes anyway (ML-DSA-44 is category 2 while Falcon-512 and SLH-DSA-128s are category 1).
- **A derivation that succeeds says nothing about constant-time behaviour.** Nothing on this page could fail if the implementation leaked its key through timing or power draw.

That last one is the lab's **negative claim**, and it has a fixture rather than a disclaimer: corrupt one bit of one ML-KEM ciphertext byte and decapsulate it. The ciphertext derived, decapsulation completed, the shared secret is full length, and ML-KEM reported no error — because FIPS 203 specifies *implicit rejection* and there is no error to report. Every check the page performs passes. The key is wrong. The verdict reads **DECAPSULATED — AND WRONG**, and `e2e/claims.spec.ts` asserts all three of: the fixture is reachable through the UI, every rendered check reports success in that state, and the limitation is visible on screen and not behind a disclosure.

## Real-World Usage

- **TLS 1.3** is where these byte counts land first. Chrome and Firefox ship ML-KEM-768 + X25519 hybrid key exchange by default; the buffer calculator illustrates that pairing. The calculator measures library buffers and excludes TLS framing and protocol encodings.
- **Certificates** are the harder half. A post-quantum signature in a certificate chain multiplies: every intermediate, every OCSP staple, every SCT. The Certificate and CertificateVerify rows in the wire panel are the ones that make migration expensive.
- **Firmware and code signing** is where SLH-DSA's trade can be worth it: signing happens rarely and offline, verification is comparatively cheap, and its mathematical security relies on hash-function properties rather than a lattice assumption. This does not certify an implementation against power leakage. [*Correlation Power Analysis on SHA-2-Based SLH-DSA*](https://eprint.iacr.org/2026/2753) (ePrint 2026/2753, 4 November 2026) is a preprint reporting non-profiled, stage-wise power analysis of all six SHA-2 sets on a measured Cortex-M4 implementation. Its success rates assume preceding secret values supplied at each stage, not end-to-end full-seed recovery; it does not demonstrate a vulnerability in this browser implementation. The chooser retains SLH-DSA candidates with a visible caveat instead of treating one physical experiment as a blanket scheme exclusion.
- **Falcon / FN-DSA** is chosen where bytes on the wire dominate. This chooser conservatively excludes its current floating-point implementation for side-channel-exposed signing. [*Flying, Not Floating*](https://eprint.iacr.org/2026/2431) (ePrint 2026/2431, released 12 October 2026) reports fixed-point Falcon-512/1024 on Cortex-M4. That preprint is not independent side-channel assurance or a final FN-DSA standard; the alternative is not evaluated by this chooser.

## How to Run Locally

```bash
git clone https://github.com/systemslibrarian/crypto-lab-pq-chooser.git
cd crypto-lab-pq-chooser
npm install
npm run dev        # http://localhost:5173/crypto-lab-pq-chooser/
```

```bash
npm test           # Vitest: KATs, invariants, the misquote data, the harness
npm run build      # tsc --noEmit && vite build
npx playwright install chromium
npm run test:a11y  # axe WCAG 2.1 A/AA gate against the production build
npm run test:claims
```

## Further reading

<!-- BEGIN GENERATED FURTHER READING -->

The research papers and specifications behind this lab: where each construction comes from, the attacks and analyses that test it, and the standards it follows. Each note says what that source adds to this lab.

- **ML-KEM key establishment.** National Institute of Standards and Technology (US). Module-Lattice-Based Key-Encapsulation Mechanism Standard. FIPS 203, 2024. [doi:10.6028/NIST.FIPS.203](https://doi.org/10.6028/NIST.FIPS.203). Defines the ML-KEM parameter families compared by the lab.
- **ML-DSA signatures.** National Institute of Standards and Technology (US). Module-Lattice-Based Digital Signature Standard. FIPS 204, 2024. [doi:10.6028/NIST.FIPS.204](https://doi.org/10.6028/NIST.FIPS.204). Defines the standardized ML-DSA signature families.
- **SLH-DSA signatures.** National Institute of Standards and Technology (US). Stateless Hash-Based Digital Signature Standard. FIPS 205, 2024. [doi:10.6028/NIST.FIPS.205](https://doi.org/10.6028/NIST.FIPS.205). Defines the standardized hash-based signature families.
- **Classical comparison curve parameters.** Lily Chen, Dustin Moody, Andrew Regenscheid, Angela Robinson, Karen Randall. Recommendations for Discrete Logarithm-based Cryptography: Elliptic Curve Domain Parameters. NIST SP 800-186, 2023. [doi:10.6028/NIST.SP.800-186](https://doi.org/10.6028/NIST.SP.800-186). Defines P-256 and P-384 parameters used by the classical baselines and hybrid components. Use each algorithm or combiner’s own specification for its key, ciphertext and signature formats.
- **Electromagnetic key recovery on Falcon.** Emre Karabulut, Aydin Aysu. FALCON Down: Breaking FALCON Post-Quantum Signature Scheme through Side-Channel Attacks. Proceedings of the 58th ACM/IEEE Design Automation Conference (DAC 2021), 2021, pp. 691-696. [doi:10.1109/dac18074.2021.9586131](https://doi.org/10.1109/dac18074.2021.9586131). Extracts Falcon signing keys from about 10,000 electromagnetic measurements of the reference software on an Arm Cortex-M4 by targeting the floating-point multiplications in its Fast Fourier Transform: the physical leakage behind the Falcon row of the implementation-risk table, which no size, timing or round trip on this page can detect.
- **KyberSlash timing attacks on ML-KEM implementations.** Daniel J. Bernstein, Karthikeyan Bhargavan, Shivam Bhasin, Anupam Chattopadhyay, Tee Kiah Chia, Matthias J. Kannwischer, Franziskus Kiefer, Thales Bandiera Paiva, Prasanna Ravi, Goutam Tamvada. KyberSlash: Exploiting secret-dependent division timings in Kyber implementations. IACR Transactions on Cryptographic Hardware and Embedded Systems 2025(2), 2025, pp. 209-234. [doi:10.46586/tches.v2025.i2.209-234](https://doi.org/10.46586/tches.v2025.i2.209-234). Presents two timing vulnerabilities from secret-dependent divisions in several Kyber implementations, the official reference code among them, and recovers secret keys within minutes to hours on a Raspberry Pi 2 and an Arm Cortex-M4: the attack behind the KyberSlash row of the implementation-risk table.
- **Cost of post-quantum signatures in TLS 1.3.** Dimitrios Sikeridis, Panos Kampanakis, Michael Devetsikiotis. Post-Quantum Authentication in TLS 1.3: A Performance Study. Network and Distributed System Security Symposium (NDSS 2020), 2020. [doi:10.14722/ndss.2020.24203](https://doi.org/10.14722/ndss.2020.24203). Measures how NIST's candidate post-quantum signature algorithms change TLS 1.3 handshake time and server connection rate under realistic network conditions, weighing long signatures against heavy computation: the same size-against-speed trade-off as this lab's buffer calculator and benchmark, measured on a network rather than in one browser.
- **Curve status · December 2026.** Crypto Lab. Curve status · December 2026. [Dated notice and sources](https://github.com/systemslibrarian/crypto-lab/blob/main/docs/curve-status-2026-12.md). Shared dated notice and source links.

<!-- END GENERATED FURTHER READING -->

Additional catalog selections checked on **22 December 2026 UTC**. Earlier scientific and policy review dates remain unchanged.

DOI metadata, editions and catalog identities were checked on **21 December 2026 UTC**.
This bibliographic check does not extend the scientific review or complete the full
Accuracy pass. The [verification record](docs/doi-verification.json) preserves its scope.

## Related demos

<!-- BEGIN GENERATED RELATED DEMOS -->

- [PQ Families](https://systemslibrarian.github.io/crypto-lab-pq-families/)
- [Falcon Seal](https://systemslibrarian.github.io/crypto-lab-falcon-seal/)
- [Dilithium Seal](https://systemslibrarian.github.io/crypto-lab-dilithium-seal/)
- [Hybrid Guide](https://systemslibrarian.github.io/crypto-lab-hybrid-guide/)
- [KEM Trap](https://systemslibrarian.github.io/crypto-lab-kem-trap/)
- [KyberSlash](https://systemslibrarian.github.io/crypto-lab-kyberslash/)

<!-- END GENERATED RELATED DEMOS -->

## Build & Verify

**Vitest: 316 tests across 15 files, all passing** — plus **47 Playwright claims tests**, **13 layout-gate tests**, **2 performance-budget tests**, **6 accessibility-gate tests** and **2 cross-engine smoke tests**, for **386** in CI (a WebKit smoke run makes 387 locally). They cover:

- **`src/derive/kat.test.ts` — the spec KATs.** All nineteen parameter sets derived and checked against FIPS 203 Table 3, FIPS 204 Table 2, FIPS 205 Table 2 and Falcon v1.2, plus round-trip agreement, tamper rejection on every signature scheme, the hybrid compositions, and the Round-3 guard (asserting the stale 3293 and 4595 are *absent*, not merely that the right values are present).
- **`src/derive/spec-sizes.ts` — the only place a published figure exists.** `schemes.test.ts` fails the build if any module the page can reach imports it.
- **`src/derive/schemes.test.ts` — the four invariants, enforced three ways.** Structurally (nothing importable by the page imports the oracle); textually (no distinctive spec integer appears as a numeric literal in a rendering module, with strings and comments removed by a scanner rather than a regex, because `ml_kem768` and `'ML-KEM-768'` both contain 768 and neither is a size); and by output (the page's own initial HTML, before anything is derived, contains no published figure at all — with the five quoted misquote claims removed first, since a panel about misquoted numbers has to be able to print one).
- **`src/misquote/rows.test.ts`** — every claimed figure is checked against real output and required to **disagree**. A "misquote" the library agrees with is not a misquote.
- **`src/wire/handshake.test.ts`** — the total is a concatenation's length, the parts sum to it, and Falcon signature lengths can vary between runs.
- **`src/derive/kem-fixture.test.ts`** — implicit rejection across six different corrupted bytes, and the negative claim scoped to the construction rather than to the field.
- **`src/bench/stats.test.ts`** — the percentile estimator pinned to R type-7 against hand-worked values, and ops/sec derived from the median.
- **`src/choose/rules.test.ts`** — the chooser, against real derived rows. Every constraint is checked to actually constrain (and to say why it excluded what it excluded), every byte a shortlist cites is re-derived from the row it came from by a different route, a variable-length signature is charged at the top of its measured range rather than the bottom, and a set nobody derived is reported as unranked rather than ranked from its published figure.
- **`src/export/run-export.test.ts`** and **`src/share/url-state.test.ts`** — the export describes the run rather than just the numbers (and carries no key material, asserted); the link round-trips, falls back rather than throwing on a hand-edited hash, drops pins that are not parameter sets, and encodes no derived figure.
- Plus the UA parsers, the timer-resolution probe, the formatting rules (including the refusal to print a figure below the clock's resolution), the retirement/no-op logic and the failure-code table.

**Accessibility gate:** `@axe-core/playwright` scans the **production build** for zero WCAG 2.1 A/AA violations, at desktop and 380px width, across every state the page can be in — first paint with all nineteen rows queued, core-ready with a shortlist rendered, both chooser tracks, a shortlist of one, an empty shortlist with deferred sets and exclusions listed, the excluded list opened, two and then three candidates pinned into the tray and one removed, the deferred sets measuring on request, the whole matrix derived, every disclosure open, every claim-checker branch, a computed buffer total, a real benchmark run, the negative-claim fixture, three hover states, focus rings, and a browser with no Web Worker. The gate goes beyond axe's `violations` array: it asserts the `incomplete` bucket, computes contrast arithmetically over composited colour (every meaningful surface here is a `color-mix()` axe declines to resolve), measures WCAG 1.4.11 control boundaries against a ratchet baseline, and checks reflow, scroller keyboard reachability and invisible focus targets — none of which axe has a rule for.

Six real defects were found by those gates and fixed rather than baselined. CI caught the sixth that this machine could not: a `<select>` is sized by its longest option, the Linux runner's font metrics are wider than macOS's, and a chooser field that fitted a 380px viewport locally overflowed it by 19px there — which is why the layout gate now checks 320px too, for headroom. The `[hidden]` probe caught author `display: flex` rules out-ranking the UA's `[hidden] { display: none }`, so the chooser's role-specific controls were hidden in name only; the axe scan caught `#app button:hover:not(:disabled)` out-specifying `.role-tab[aria-selected="true"]`, so hovering the tab you had just clicked painted dark ink on a dark fill. The earlier three: the derivation log scrolled with no keyboard route (2.1.1); the hero's `align-items: flex-start` made its children size to fit-content once stacked, overflowing a phone (1.4.10); and the `.sr-only` spans that explain each empty cell were absolutely positioned with no positioned ancestor, so fifty-seven of them escaped the matrix's scroll container and pushed the document to 702px inside a 380px viewport. `e2e/nontext-baseline.ts` is empty, and that is the terminal state of the ratchet, not an unrun check.

**Layout gate:** `e2e/layout.spec.ts` covers the class of defect the other two suites cannot see — a page that is accessible, truthful and unusable. It measures, at 390x844 and 1440x900: that the first action is above the fold (on a phone, the exhibit strip's link into the chooser), that the hero reserves no dead space, that the matrix needs no horizontal travel on a phone and keeps its table semantics while stacked, that a fragment link does not scroll its heading under the sticky bar, and that nothing pushes the document sideways at 320, 360 or 390px on either chooser track. It measures numbers rather than diffing screenshots, for the reason given at the top of that file.

**Performance budget:** `e2e/perf.spec.ts` budgets **time to first actionable result** and **time to core-ready** separately from all-sets-complete, because they are separate claims and the gap between them is the whole scheduling decision. Measured here: 203 ms to a usable chooser, 2.0 s to sixteen sets derived with a shortlist on screen. The budgets (5 s and 20 s) are not targets but a tripwire for the specific regression of deriving the expensive sets eagerly again, which measured 13 s here and 24 s in a reviewer's browser.

**Cross-engine and post-deploy smoke:** `e2e/smoke.spec.ts` runs in Chromium and Firefox against the build, and again in CI **after the Pages deploy** against the live URL — because `vite preview` and GitHub Pages serve the project subpath and the module worker differently enough that a wrong `base` or a 404ing worker chunk is green locally and silently broken live.

**Claims suite:** `e2e/claims.spec.ts` checks the page tells the truth — the status counter against the rows it counts, every misquote verdict against the matrix cell that settles it, the handshake parts against the matrix rows for the same schemes and against the printed total, the hybrid overhead percentage recomputed from two printed byte counts, the category column's unalignment re-derived from the rendered categories, every failure path with its cause, verdict retirement and its no-op guard, the `[hidden]` cascade probe, the shortlist's provenance (every candidate is a real row, every byte it cites is that row's, device speed is stated as absent rather than filled in), the comparison tray's provenance chips and its absence of any scored row, the share link's round trip, the role-correct benchmark baselines, and the three §4.1d negative-claim assertions. Not one expected byte count is written into that file.

### Measured derivation cost, and the scheduling decision it made

On the machine this was written on (Apple M5, Node 26, median of 5). These drive a scheduling decision, so they are measured rather than assumed:

| Scheme | keygen | sign / encapsulate |
|---|---|---|
| ML-KEM (any set) | ~0.5 ms | ~0.5 ms |
| ML-DSA (any set) | ~2 ms | 3–5 ms |
| Falcon-512 / Falcon-1024 | 69 ms / 223 ms | ~5 ms |
| SLH-DSA-128f / 192f / 256f | 5–15 ms | 43 / 76 / 274 ms |
| **SLH-DSA-128s** | 107 ms | **851 ms** |
| **SLH-DSA-192s** | 166 ms | **2 006 ms** |
| **SLH-DSA-256s** | 240 ms | **4 425 ms** |

In Chromium on the same machine the split is starker still: the **sixteen core sets land in about 2.0 s** and the three `s` sets add a further **11–12 s** — 85% of the wait for 16% of the table. A reviewer's browser measured **24.0 s** for the whole matrix.

That measurement made the scheduling decision, which is exactly what the brief pre-authorised ("if a mid-range Android takes 20 s rather than 5, the `s`-variants may need to be derive-on-click rather than eager-behind-the-others — that is a decision the measurement makes, not this brief"). The core sets derive on load; the three `s` sets are **deferred until asked for**, and say so on the row.

**The mid-range phone remains genuinely unmeasured**, and is still the open verification item. CDP CPU throttling was tried as a proxy and does not work: `Emulation.setCPUThrottlingRate` throttles the renderer's main thread and does not reach a dedicated worker — 1×, 4× and 6× all produced the same ~13 s here. Nothing in this repo claims a phone measurement it does not have.

**Known gaps, stated rather than papered over.** WebKit is not in the CI gate: it is the one engine whose Playwright build genuinely needs the system packages `playwright install --with-deps` installs, and that apt step is banned in this fleet after it wedged 547 runs. The WebKit smoke project exists and runs locally (`npm run test:smoke:webkit`); CI covers Chromium and Firefox. Visual regression is done by **measuring geometry** rather than comparing screenshots — see the reasoning at the top of `e2e/layout.spec.ts`; screenshots are captured as run artifacts, not as the oracle. And `DERIVE_FAILED` is not reachable from the browser — `@noble/post-quantum` 0.7.x derives all nineteen sets in every browser the gate runs — so the claims suite cannot drive a fixture for it. It is covered by unit tests that drive the adapter and the renderer directly, and there is no debug mode added to fake it, because a mode only this lab has would be a worse answer than an honest gap. Two more: the measured costs above are an Apple M5 and have **not** been re-measured on a mid-range phone, which is the number that decides whether the slow sets should become derive-on-click rather than eager-behind-the-others; and misquote row 5 (UOV) is cited rather than derived, because UOV is not among the sets this page runs.

---

*One of the browser demos in the [Crypto Lab](https://crypto-lab.systemslibrarian.dev/) suite.*

*"So whether you eat or drink or whatever you do, do it all for the glory of God." — 1 Corinthians 10:31*

## Limited-use SLH-DSA draft

The live demo includes a dated [SP 800-230 initial-public-draft reference](https://csrc.nist.gov/pubs/sp/800/230/ipd) (13 April 2026), with its 2²⁴-signature per-key limit and explicit non-final, non-general-purpose scope. SPHINCS Ledger provides a workload budget model, not a durable signing counter; PQ Chooser keeps the draft variants unranked and outside measured exports. Existing FIPS 205 executable parameter sets remain the ones these labs sign and measure.

### Timed-operation validity

Every warm-up and measured result is checked after the timer stops: KEM/key-agreement secrets must agree, generated keys must support a round trip, and signatures must verify. A failed check rejects the run; starting another run retires previous timings from display, ranking and export. Validation costs wall time and may influence cache/JIT state, so compare only runs under this harness. Round trips do not replace independent conformance tests. Tests inject corrupt outputs and a failed rerun.
