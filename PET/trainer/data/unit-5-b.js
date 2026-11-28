/* Unit %d — additional exam-style quiz items (generated 2026-11).
 * Same material as the lecture, written as variants of the slide content.
 * Loaded automatically as the continuation file of unit-5.js
 * (see js/loader.js: X-b.js follows X.js).
 */
(function () {
  const add = (...items) => (window.TRAINER_BANK = window.TRAINER_BANK || []).push(...items);

  add(
    { id: "u5-mc-elgamal-fresh-y", type: "mc", lecture: 5, topic: "public-key", origin: "variant",
      source: "Lecture V, slides 33-35; study note 05b, sections 2-3", difficulty: 2,
      question: "Why does ElGamal choose a fresh $y$ for every encryption?",
      options: [
        "Because $y$ is part of the private key and must change whenever the key pair is regenerated.",
        "Because otherwise encryption is deterministic and an attacker who encrypts $m_0$ and $m_1$ himself can match the challenge ciphertext.",
        "Because the receiver needs a new $y$ to recompute the pad $g^{xy}$ during decryption.",
        "Because a reused $y$ would leak the group order $q$ to anyone who sees two ciphertexts."
      ],
      correct: 1,
      explanation: "With a fixed $y$ the scheme is deterministic: $pk$ is public, so $A$ encrypts both candidates itself and compares them with $c_b$. The fresh $y$ makes $c_1$ and hence the pad new on every call." },
    { id: "u5-mc-prf-enc-nonce", type: "mc", lecture: 5, topic: "public-key", origin: "variant",
      source: "Lecture V, slides 5-7", difficulty: 2,
      question: "The private-key scheme from the lecture encrypts as $c = (r, F(k,r) \\oplus m)$. Why does the ciphertext contain $r$ in the clear?",
      options: [
        "Because $r$ is an ephemeral key that the receiver combines with $k$ before evaluating $F$.",
        "Because $r$ blinds the key $k$ for an attacker who obtains many ciphertexts.",
        "Because the receiver must recompute the same pad $F(k,r)$, and $r$ alone reveals nothing about $k$ or $m$.",
        "Because $r$ serves as a checksum with which the receiver detects modified ciphertexts."
      ],
      correct: 2,
      explanation: "The pad is $F(k,r)$; without $r$ the receiver cannot recompute it. Sending $r$ is safe because $F$ under an unknown key is pseudorandom, so the pad is not derivable from it." },
    { id: "u5-mc-dh-transcript", type: "mc", lecture: 5, topic: "public-key", origin: "variant",
      source: "Lecture V, slide 21", difficulty: 1,
      question: "Which values does an eavesdropper obtain from a run of the Diffie-Hellman key exchange?",
      options: [
        "$(G, q, g, g^x, g^y)$",
        "$(G, q, g, x, y)$",
        "$(G, q, g, g^{xy})$",
        "$(g^x, g^y, x \\cdot y)$"
      ],
      correct: 0,
      explanation: "The transcript holds the public parameters and the two group elements $h_A = g^x$ and $h_B = g^y$; neither the exponents nor the resulting key ever appear on the wire." },
    { id: "u5-mc-ddh-easy-consequence", type: "mc", lecture: 5, topic: "public-key", origin: "variant",
      source: "Lecture V, slides 22 and 35; note 05b, section 5", difficulty: 3,
      question: "If the DDH problem is easy in some group, what follows for ElGamal over that group?",
      options: [
        "ElGamal stays CPA-secure but loses correctness, because decryption then uses the wrong pad.",
        "Only key generation is affected, since DDH makes no statement about encryption.",
        "ElGamal becomes deterministic, because the distinguisher recovers $y$ from $c_1$.",
        "ElGamal is not CPA-secure there, because the pad $g^{xy}$ can be told apart from a random group element."
      ],
      correct: 3,
      explanation: "The theorem is a reduction from ElGamal to DDH, so a DDH distinguisher with non-negligible advantage yields a CPA attacker with non-negligible advantage. Correctness is untouched, which is what makes the first option attractive." },
    { id: "u5-mc-pke-cpa-length", type: "mc", lecture: 5, topic: "public-key", origin: "variant",
      source: "Lecture V, slide 31", difficulty: 2,
      question: "Why does the public-key CPA experiment require $|m_0| = |m_1|$?",
      options: [
        "Because ElGamal can only encrypt messages whose bit length equals the bit length of $q$.",
        "Because otherwise the length of the challenge ciphertext alone would reveal which message was encrypted.",
        "Because the attacker must not be able to encrypt the two messages under $pk$ himself.",
        "Because the reduction to DDH only works for messages of equal length."
      ],
      correct: 1,
      explanation: "Without the restriction $A$ wins with certainty by comparing ciphertext lengths, so the game would be unwinnable for any scheme. The attacker can always encrypt under $pk$, which is why the third option is wrong." },
    { id: "u5-mc-elgamal-reduction-pk", type: "mc", lecture: 5, topic: "public-key", origin: "variant",
      source: "Lecture V, slides 22-24; note 05b, section 5", difficulty: 3,
      question: "In the reduction from ElGamal CPA security to DDH, how does $B$ obtain the public key it hands to $A$?",
      options: [
        "It samples $x$ itself, computes $h = g^x$, and keeps $x$ in order to answer later queries.",
        "It runs KGen twice and uses the second key pair for the challenge.",
        "It asks $A$ to output $pk$ together with the two challenge messages.",
        "It takes $h$ from its own DDH instance and sets $pk = (G, q, g, h)$ without knowing $x$."
      ],
      correct: 3,
      explanation: "$B$ embeds its DDH instance: $g^x$ becomes the public key, so the challenge ciphertext can be formed as $(g^y, T \\cdot m_b)$. It never needs $x$, and $A$ cannot tell the difference." },
    { id: "u5-mc-elgamal-malleable", type: "mc", lecture: 5, topic: "public-key", origin: "variant",
      source: "Lecture V, slide 35; note 05b, section 6", difficulty: 3,
      question: "An attacker replaces $c_2$ of an ElGamal ciphertext $(c_1, c_2)$ for an unknown $m$ by $c_2 \\cdot \\Delta$, for a group element $\\Delta$ it chose. What does decryption return?",
      options: [
        "$m \\cdot \\Delta$",
        "$m / \\Delta$",
        "$m + \\Delta$",
        "$m$, because the modified ciphertext is rejected as invalid"
      ],
      correct: 0,
      explanation: "Since $c_2 = h^y \\cdot m$, the modified value is $h^y \\cdot (m\\Delta)$, which is a well-formed ciphertext of $m\\Delta$ under the same $c_1$. Nothing is rejected, which is exactly the malleability that rules out CCA security." },
    { id: "u5-mc-elgamal-encoding", type: "mc", lecture: 5, topic: "public-key", origin: "variant",
      source: "Lecture V, slide 35; note 05b, sections 7-8", difficulty: 3,
      question: "ElGamal encrypts a small integer $m$ by encoding it as $g^m$. What does decryption then require?",
      options: [
        "Solving the discrete logarithm in the whole group, which is why only prime-order groups are used.",
        "Adding the encoding exponent to the private key, so that $m$ can be recovered directly.",
        "Trying the candidates in the message space until $g^m$ matches $v$, which is feasible only if that space is polynomially large.",
        "Hashing $v$ and looking the digest up in a table shared by sender and receiver."
      ],
      correct: 2,
      explanation: "The encoding is injective, so a search over $S$ finds a unique $m$. With $|S|$ polynomial in $\\lambda$ this is efficient; over all of $\\mathbb{Z}_p$ the same step would be a hard discrete logarithm." },
    { id: "u5-mc-hybrid-large", type: "mc", lecture: 5, topic: "public-key", origin: "variant",
      source: "Lecture V, slide 35; note 05b, section 8", difficulty: 2,
      question: "Why is hybrid encryption used when ElGamal has to protect a large message?",
      options: [
        "Because ElGamal becomes insecure once the message is longer than the group order.",
        "Because DDH fails for long messages, so the group operation is replaced by a PRF.",
        "Because ElGamal can only encrypt group elements, so it carries just a symmetric key and the data is encrypted with a symmetric cipher.",
        "Because hybrid encryption removes the need for fresh randomness and thus speeds up encryption."
      ],
      correct: 2,
      explanation: "ElGamal's message space is the group, and encoding arbitrary long data as a group element would make decryption infeasible. The asymmetric part therefore transports only a key; bulk data goes through a symmetric cipher such as AES." },
    { id: "u5-mc-cdh-def", type: "mc", lecture: 5, topic: "public-key", origin: "variant",
      source: "Lecture V, slides 24-26", difficulty: 1,
      question: "Which assumption states exactly that no efficient algorithm can compute $g^{xy}$ from $g^x$ and $g^y$?",
      options: [
        "The computational Diffie-Hellman assumption.",
        "The discrete logarithm assumption.",
        "The decisional Diffie-Hellman assumption.",
        "The pseudorandom function assumption."
      ],
      correct: 0,
      explanation: "CDH is the search problem of computing the shared value from the two group elements. DDH only asks to distinguish that value from a random one, and DLog asks for the exponent itself." },
    { id: "u5-tf-generator-easy", type: "tf", lecture: 5, topic: "public-key", origin: "variant",
      source: "Lecture V, slide 27", difficulty: 2,
      statement: "In a cyclic group of prime order, finding a generator requires factoring the group order.",
      answer: false,
      explanation: "In a group of prime order every element other than the identity is a generator, so one can simply pick an element and test that it is not the identity. Factoring the order plays no role." },
    { id: "u5-tf-elgamal-additive", type: "tf", lecture: 5, topic: "public-key", origin: "variant",
      source: "Lecture V, slide 35; note 05b, section 6", difficulty: 2,
      statement: "ElGamal is additively homomorphic: from encryptions of $m$ and $m'$ one can compute an encryption of $m + m'$ without the secret key.",
      answer: false,
      explanation: "ElGamal is homomorphic with respect to the group multiplication: combining ciphertexts yields an encryption of $m \\cdot m'$. Addition would require a different scheme, since the group offers no addition of plaintexts." },
    { id: "u5-tf-reduction-advantage", type: "tf", lecture: 5, topic: "public-key", origin: "variant",
      source: "Lecture V, slides 10-13; note 05b, section 5", difficulty: 3,
      statement: "If $B$ simulates the view of $A$ perfectly and $A$ wins its game with advantage $\\varepsilon$, then $B$ solves the underlying problem with advantage at least $\\varepsilon$.",
      answer: true,
      explanation: "Perfect simulation means $A$ behaves exactly as in its own game, so every win of $A$ is a correct answer for $B$. This advantage transfer is the quantitative part of the reduction, alongside the runtime analysis." },
    { id: "u5-tf-pke-correctness", type: "tf", lecture: 5, topic: "public-key", origin: "variant",
      source: "Lecture V, slide 30", difficulty: 2,
      statement: "Correctness of a public-key encryption scheme only requires that decryption recovers the message with overwhelming probability.",
      answer: false,
      explanation: "The definition demands perfect correctness: for every security parameter, every key pair from KGen and every message $m$, decryption must return $m$ exactly. A negligible error probability is not allowed." },
    { id: "u5-tf-hybrid-key", type: "tf", lecture: 5, topic: "public-key", origin: "variant",
      source: "Lecture V, slide 35; note 05b, section 8", difficulty: 2,
      statement: "In hybrid encryption ElGamal is used to transport a symmetric key, and the actual data is encrypted under that key with a symmetric cipher.",
      answer: true,
      explanation: "The asymmetric scheme only protects a short key, which fits its group-element message space; the bulk data is then handled by a fast symmetric cipher such as AES or an AEAD scheme." }
  );
})();
