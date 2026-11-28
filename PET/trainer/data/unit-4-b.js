/* Unit %d — additional exam-style quiz items (generated 2026-11).
 * Same material as the lecture, written as variants of the slide content.
 * Loaded automatically as the continuation file of unit-4.js
 * (see js/loader.js: X-b.js follows X.js).
 */
(function () {
  const add = (...items) => (window.TRAINER_BANK = window.TRAINER_BANK || []).push(...items);

  add(
    { id: "u4-mc-secdef-components", type: "mc", lecture: 4, topic: "symmetric", origin: "variant",
      source: "Lecture IV, slides 13-14", difficulty: 2,
      question: "Every security definition in the lecture is assembled from two components. Which pair is it?",
      options: [
        "A security parameter and a negligible function.",
        "A correctness requirement and an efficiency bound.",
        "A key distribution and an oracle interface.",
        "A security goal and an adversarial model."
      ],
      correct: 3,
      explanation: "Slide 14 splits each definition into the goal (confidentiality, integrity, authenticity) and the adversary's capabilities, such as oracle access and resources. The security parameter and negligible functions are notation used inside a definition, not its two components." },
    { id: "u4-mc-cpa-equal-length", type: "mc", lecture: 4, topic: "symmetric", origin: "variant",
      source: "Lecture IV, slide 18", difficulty: 1,
      question: "Which condition does the CPA experiment impose on the two messages $m_0, m_1$ that the adversary submits?",
      options: [
        "They must have the same length, so the ciphertext size cannot reveal the bit.",
        "They must differ in at least one bit, otherwise the challenge is trivial.",
        "They must not have been queried to the oracle before the challenge.",
        "They must be chosen before the adversary is given the encryption oracle."
      ],
      correct: 0,
      explanation: "The game requires $|m_0| = |m_1|$ so that the ciphertext length cannot leak the challenge bit. Nothing forbids $m_0 = m_1$ or previously queried messages, and the oracle is available both before and after the challenge." },
    { id: "u4-mc-unbounded-adversary", type: "mc", lecture: 4, topic: "symmetric", origin: "variant",
      source: "Lecture IV, slide 13", difficulty: 3,
      question: "The definitions in this lecture bound the success probability of every PPT adversary. What does that give up compared to perfect, information-theoretic security?",
      options: [
        "Correctness for all messages, which now only holds with high probability.",
        "Protection against an adversary with unbounded computing power.",
        "The ability to encrypt messages of arbitrary length.",
        "Security against adversaries that may choose plaintexts."
      ],
      correct: 1,
      explanation: "Slide 13 motivates computational definitions by the infeasibility of perfect security: restricting to efficient adversaries is exactly what allows keys shorter than the message. Correctness is still required for every key and message, and CPA security is stronger than the models it replaces." },
    { id: "u4-mc-prf-deterministic", type: "mc", lecture: 4, topic: "prfs", origin: "variant",
      source: "Lecture IV, slides 21-23", difficulty: 3,
      question: "A PRF is deterministic: the same key and input always give the same output. Why does this not contradict the requirement that its outputs look random?",
      options: [
        "Because the key is refreshed for every evaluation of the function.",
        "Because the ideal random function is itself deterministic and consistent.",
        "Because the distinguisher is allowed only a single oracle query.",
        "Because the output is longer than the input, which hides the structure."
      ],
      correct: 1,
      explanation: "The ideal object $f \\in \\mathrm{Func}_n$ is a fixed function with consistent answers, so a distinguisher that saw two different answers for the same input would immediately identify it as random. Determinism is therefore shared by both worlds and cannot be the distinguishing feature." },
    { id: "u4-mc-prf-applications", type: "mc", lecture: 4, topic: "prfs", origin: "variant",
      source: "Lecture IV, slide 21", difficulty: 1,
      question: "The lecture names PRFs as a building block for which group of tasks?",
      options: [
        "Hash tables, file integrity checks and password storage.",
        "Key exchange, secure multi-party computation and electronic voting.",
        "Encryption, message authentication codes and digital signatures.",
        "Compression, error correction and packet routing."
      ],
      correct: 2,
      explanation: "Slide 21 lists encryption, MACs, digital signatures and protocols. Hash tables and password storage appear on slide 32 as applications of hash functions, which is the trap in the first option." },
    { id: "u4-mc-hash-output-length", type: "mc", lecture: 4, topic: "hashes", origin: "variant",
      source: "Lecture IV, slides 34-35", difficulty: 2,
      question: "Which property belongs to the formal definition of a hash function $(\\mathrm{Gen}, H)$?",
      options: [
        "The key $s$ must be kept secret, otherwise collisions become easy to find.",
        "The function must be injective on inputs shorter than the digest.",
        "The digest length grows with the length of the input message.",
        "The digest length is fixed by a polynomial in the security parameter."
      ],
      correct: 3,
      explanation: "Slide 34 requires $H^s(x) \\in \\{0,1\\}^{\\ell(n)}$ for a fixed polynomial $\\ell$ and arbitrary $x \\in \\{0,1\\}^*$. The key is explicitly not secret, and a compressing function cannot be injective." },
    { id: "u4-mc-hash-sign-cr", type: "mc", lecture: 4, topic: "hashes", origin: "variant",
      source: "Lecture IV, slide 29; notes, Hash Functions", difficulty: 3,
      question: "Hash-and-sign signs $H(m)$ instead of $m$. Which property of $H$ does the unforgeability of the resulting scheme rely on?",
      options: [
        "That $H$ behaves like a PRF under a secret key chosen at setup.",
        "That $H$ is one-way, so the message cannot be recovered from its digest.",
        "That $H$ is collision resistant, so a signature cannot be reused on a colliding message.",
        "That $H$ is randomized, so equal messages produce unrelated digests."
      ],
      correct: 2,
      explanation: "A collision would turn a signature obtained for $m$ into a valid signature for a different message $m'$, which is exactly a forgery; the notes state that the security of hash-and-sign is inherited from collision resistance. One-wayness protects the confidentiality of the message, which the signature does not need." },
    { id: "u4-mc-schnorr-r-needed", type: "mc", lecture: 4, topic: "signatures", origin: "variant",
      source: "Lecture IV, slide 42", difficulty: 3,
      question: "A Schnorr signature is the pair $(R, s)$ rather than $s$ alone. Why must $R$ be transmitted?",
      options: [
        "Because $R$ is the encrypted nonce that the signer needs for the next signature.",
        "Because the verifier recomputes $h = H(vk, R, m)$ and therefore needs $R$ as a hash input.",
        "Because $s$ alone is shorter than a group element and cannot be decoded.",
        "Because $R = g^r$ allows the verifier to recover the signing key $sk$."
      ],
      correct: 1,
      explanation: "Verification checks $g^s = R \\cdot vk^h$ with $h = H(vk, R, m)$, so without $R$ the verifier cannot compute the challenge, and $R$ cannot be derived from $s$ without $r$. The last option inverts the requirement: publishing $R$ must not reveal $sk$." },
    { id: "u4-mc-euf-oracle-why", type: "mc", lecture: 4, topic: "signatures", origin: "variant",
      source: "Lecture IV, slide 28", difficulty: 2,
      question: "In the EUF-CMA game the adversary may have any message of its choice signed. Why is this oracle part of the model?",
      options: [
        "To model chosen-message attacks, in which known signatures must not help forge a new one.",
        "To hand the adversary the signing key indirectly, so that only the message choice remains.",
        "To let the challenger check the correctness of the scheme before the game starts.",
        "To force the adversary to commit to its forgery before it sees the verification key."
      ],
      correct: 0,
      explanation: "The oracle models a real attacker that can obtain signatures on messages it picks; the win condition excludes precisely those messages via $m^* \\notin Q$. The oracle returns signatures and never $sk$, and the forgery is produced after all queries." },
    { id: "u4-tf-cpa-one-bit", type: "tf", lecture: 4, topic: "symmetric", origin: "variant",
      source: "Lecture IV, slide 15", difficulty: 2,
      statement: "CPA security requires that no efficient adversary can recover the complete plaintext from a ciphertext.",
      answer: false,
      explanation: "The goal is stronger: the adversary must not learn any information about the plaintext, not even a single bit. A scheme that hides all but one bit would satisfy the weaker statement and is still not CPA-secure." },
    { id: "u4-tf-prf-known-key", type: "tf", lecture: 4, topic: "prfs", origin: "variant",
      source: "Lecture IV, slides 22-23", difficulty: 2,
      statement: "A PRF must remain indistinguishable from a random function even when the distinguisher is given the key $k$.",
      answer: false,
      explanation: "The key is drawn uniformly and hidden from the distinguisher; the probabilities in the definition are over that hidden choice. With $k$ in hand, $F(k, \\cdot)$ is a fixed computable function and can be compared against the oracle answer point by point." },
    { id: "u4-tf-sign-deterministic", type: "tf", lecture: 4, topic: "signatures", origin: "variant",
      source: "Lecture IV, slides 26 and 42", difficulty: 2,
      statement: "Because verification is deterministic, a secure signature scheme must also have a deterministic signing algorithm.",
      answer: false,
      explanation: "Sign is a PPT algorithm and may randomize: Schnorr draws a fresh $r$ for every signature. Correctness only demands that every signature the algorithm outputs is accepted, which is a separate requirement from the determinism of Vrfy." },
    { id: "u4-tf-mix-and-match", type: "tf", lecture: 4, topic: "signatures", origin: "variant",
      source: "Lecture IV, slide 28; notes, key points", difficulty: 3,
      statement: "A scheme that signs each block of a long message separately can be broken by mix-and-match, that is, by combining signed blocks taken from different messages into a signature for a new message.",
      answer: true,
      explanation: "Each block signature is valid on its own, so recombining blocks from two legitimately signed messages yields a valid signature for a message that was never signed, which wins EUF-CMA. Hash-and-sign avoids this by signing one digest of the whole message." },
    { id: "u4-tf-hashcoll-key-public", type: "tf", lecture: 4, topic: "hashes", origin: "variant",
      source: "Lecture IV, slides 35-36", difficulty: 2,
      statement: "The collision-resistance experiment hands the adversary the key $s$ before it outputs its pair, because $s$ is not a secret.",
      answer: true,
      explanation: "In HashColl the challenger samples $s \\leftarrow \\mathrm{Gen}(1^\\lambda)$ and gives $s$ to the adversary, which then outputs $(x_0, x_1)$. The key exists so that a pair hardcoded for one function does not break the scheme for all keys; $H^s$ is public, so hiding $s$ would make the notion meaningless." }
  );
})();
