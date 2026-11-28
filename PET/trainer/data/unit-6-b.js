/* Unit %d — additional exam-style quiz items (generated 2026-11).
 * Same material as the lecture, written as variants of the slide content.
 * Loaded automatically as the continuation file of unit-6.js
 * (see js/loader.js: X-b.js follows X.js).
 */
(function () {
  const add = (...items) => (window.TRAINER_BANK = window.TRAINER_BANK || []).push(...items);

  add(
    { id: "u6-mc-version-rfc8446", type: "mc", lecture: 6, topic: "tls", origin: "variant",
      source: "Lecture VI, slide 6", difficulty: 1,
      question: "According to the version table, which TLS version was published in 2018 and standardized as RFC 8446?",
      options: [
        "TLS 1.2, standardized in 2018 as the successor of RFC 5246",
        "TLS 1.1, standardized in 2018 after the deprecation of SSL 3",
        "TLS 1.3, standardized ten years after TLS 1.2",
        "SSL 3, re-published as RFC 8446 when it was renamed to TLS"
      ],
      correct: 2,
      explanation: "The table dates TLS 1.3 to 2018 with RFC 8446, ten years after TLS 1.2 (2008, RFC 5246). TLS 1.1 belongs to 2006 and RFC 4346, and SSL 3 predates TLS 1.0 by four years." },
    { id: "u6-mc-encrypted-messages", type: "mc", lecture: 6, topic: "tls", origin: "variant",
      source: "Lecture VI, slide 10", difficulty: 2,
      question: "In the TLS 1.3 flow, EncryptedExtensions, Certificate, CertificateVerify and Finished are all written in braces. Which of these messages is sent without protection?",
      options: [
        "EncryptedExtensions",
        "CertificateVerify",
        "Finished",
        "ServerHello"
      ],
      correct: 3,
      explanation: "Only ClientHello and ServerHello are unprotected; the braces start with the Server Params flight. Everything from EncryptedExtensions onward, including the certificate and the Finished messages, travels inside the AEAD-protected handshake." },
    { id: "u6-mc-key-separation", type: "mc", lecture: 6, topic: "tls", origin: "variant",
      source: "Lecture VI, slide 11", difficulty: 2,
      question: "Why does the handshake derive four keys $K, K', K''$ and $K'''$ from the DH secret rather than using one key everywhere?",
      options: [
        "Because each of the four keys protects exactly one of the four handshake flights.",
        "So that no single key is used in both directions or for two different purposes.",
        "Because the KDF can only output keys of one quarter of the DH secret's length.",
        "So that the server and the client can each keep two of the keys hidden from the other."
      ],
      correct: 1,
      explanation: "The derivation separates keys by direction and purpose: the server protects its flight with $K$, the client answers under $K''$, and confirmation values use further keys. Option 1 is wrong because the number of keys follows roles, not flights, and both peers know all four." },
    { id: "u6-mc-record-header-fields", type: "mc", lecture: 6, topic: "tls", origin: "variant",
      source: "Lecture VI, slide 14", difficulty: 1,
      question: "What does a TLS record header contain?",
      options: [
        "Content type, version and length",
        "Sequence number, MAC and padding",
        "Content type, sequence number and MAC",
        "Version, key identifier and fragment count"
      ],
      correct: 0,
      explanation: "The header carries content type, version and length. The sequence number is not in the header; it is an input to the MAC, which is what lets the receiver detect reordering and replay." },
    { id: "u6-mc-tls-stripping", type: "mc", lecture: 6, topic: "tls", origin: "variant",
      source: "Lecture VI, slide 18", difficulty: 1,
      question: "What is TLS stripping?",
      options: [
        "An attacker forces the peers to negotiate SSL 3 instead of TLS 1.3.",
        "An attacker removes the MAC from a record and recomputes the sequence number.",
        "An attacker downgrades a connection from HTTPS to plain HTTP.",
        "An attacker removes the server's certificate from the handshake."
      ],
      correct: 2,
      explanation: "TLS stripping downgrades HTTPS to HTTP, so the traffic is no longer protected at all. The first option describes a downgrade attack on the protocol version, which the slides list as a separate item." },
    { id: "u6-mc-heartbleed-length", type: "mc", lecture: 6, topic: "tls", origin: "variant",
      source: "Lecture VI, slide 22", difficulty: 2,
      question: "What was the actual defect exploited by Heartbleed?",
      options: [
        "The heartbeat extension used a cipher with a keystream bias, so plaintext leaked.",
        "OpenSSL did not validate the length field of a heartbeat request and returned more bytes than the payload contained.",
        "The server accepted certificate chains of unlimited length and ran out of memory.",
        "The handshake transcript was not signed, so a heartbeat could be replayed."
      ],
      correct: 1,
      explanation: "The heartbeat request carries a payload and its claimed length; vulnerable OpenSSL versions failed to check that the claim matched the payload, so a request announcing 64 KB was answered with up to 64 KB of adjacent memory. This is an implementation bug, not a weakness of the cipher." },
    { id: "u6-mc-hybrid-decaps", type: "mc", lecture: 6, topic: "tls", origin: "variant",
      source: "Lecture VI, hybrid-encryption proof deck, slide 3", difficulty: 3,
      question: "In the hybrid construction the ciphertext is $c_1 = g^y$, $c_2 = pk^y \\cdot K$ and $c = \\mathrm{Enc}_S(K, m)$, with $pk = g^{sk}$. How does the receiver recover $K$?",
      options: [
        "$K = c_2 \\cdot c_1^{sk}$",
        "$K = c_2 - c_1 \\cdot sk$",
        "$K = c_1^{y} \\cdot c_2$",
        "$K = c_2 / c_1^{sk}$"
      ],
      correct: 3,
      explanation: "Since $c_1^{sk} = g^{ysk} = pk^y$, division removes the mask and yields $K$. Multiplying or subtracting would leave $K$ masked, and $c_1^y = g^{y^2}$ is not the encapsulating value." },
    { id: "u6-mc-tampered-keyshare", type: "mc", lecture: 6, topic: "tls", origin: "variant",
      source: "Lecture VI, slides 9-11", difficulty: 3,
      question: "An active attacker replaces the client's key share $g^x$ in the ClientHello with $g^{x'}$ before forwarding it. Why does the handshake fail instead of silently continuing with the attacker's value?",
      options: [
        "The server signs the transcript, so the modified ClientHello changes the signed data and the client's verification fails.",
        "The client encrypts its key share, so the attacker cannot modify it without the session key.",
        "The server notices the change because the record MAC covers the ClientHello and rejects the record.",
        "The attacker cannot compute $g^{x'}$ without knowing the server's certificate."
      ],
      correct: 0,
      explanation: "The server's signature covers the whole transcript, and the client verifies it against the transcript it observed. A substituted key share makes the two transcripts differ, so $\\mathrm{Vrfy}(pk_S, \\sigma, \\mathrm{transcript})$ fails, which is exactly the tamper resistance the handshake is designed for." },
    { id: "u6-mc-hybrid-factor-two", type: "mc", lecture: 6, topic: "tls", origin: "variant",
      source: "Lecture VI, hybrid-encryption proof deck, slides 4 and 8", difficulty: 3,
      question: "The hybrid-encryption theorem bounds the advantage by $2 \\cdot \\mathrm{Adv}^{pub}_{B_{EG},\\Pi_{EG}} + \\mathrm{Adv}^{priv}_{B_S,\\Pi_S}$. Where does the factor 2 come from?",
      options: [
        "The ElGamal reduction is run twice, once for each of the two challenge messages.",
        "Both the sender and the receiver can be corrupted, so the ElGamal term is counted twice.",
        "The first game hop replaces the encapsulated key, and its probability analysis yields $|\\Pr[G_0 = 1] - \\Pr[G_1 = 1]| = 2 \\cdot \\mathrm{Adv}_{EG}$.",
        "ElGamal loses a factor 2 because its message space covers only half of the group."
      ],
      correct: 2,
      explanation: "The reduction $B_{EG}$ wins with probability $1/2 + (\\Pr[G_0 = 1] - \\Pr[G_1 = 1])/2$, so inverting that relation gives the factor 2. Only one hop and one reduction to ElGamal are involved, and the bound counts games, not corrupted parties." },
    { id: "u6-mc-pq-recover-x", type: "mc", lecture: 6, topic: "tls", origin: "variant",
      source: "Lecture VI, slide 45", difficulty: 3,
      question: "In the handshake shown, what does a post-quantum adversary gain by computing $x$ from the client's $g^x$?",
      options: [
        "Only the client's ephemeral secret, because the session keys also depend on the server's signature.",
        "The shared secret $g^{xy}$ and hence all four derived keys, so it can decrypt the encrypted part of the handshake.",
        "The ability to replay the ClientHello, but not to read the encrypted extensions.",
        "Nothing beyond what it already has, because the server's certificate is itself encrypted."
      ],
      correct: 1,
      explanation: "The slide marks exactly this: the adversary learns $x$, then knows $ss$ and all keys $K, K', K'', K'''$, which lets it read the protected handshake. Signatures and the certificate do not add a secret that would stop this." },
    { id: "u6-tf-handshake-tamper", type: "tf", lecture: 6, topic: "tls", origin: "variant",
      source: "Lecture VI, slide 9", difficulty: 1,
      statement: "The TLS handshake is designed so that an active attacker cannot force the peers to use parameters other than the ones they intended.",
      answer: true,
      explanation: "Tamper resistance is named as a security design goal of the handshake, precisely to stop an active attacker from steering the negotiation towards other parameters." },
    { id: "u6-tf-cert-plaintext", type: "tf", lecture: 6, topic: "tls", origin: "variant",
      source: "Lecture VI, slides 10-11", difficulty: 2,
      statement: "In TLS 1.3 the server's certificate is sent in plaintext so that middleboxes on the path can inspect it.",
      answer: false,
      explanation: "The Certificate message sits inside the braces, and the cryptographic core shows it arriving as part of $c_S = \\mathrm{AEAD}(K, \\mathrm{cert}[pk_S], \\sigma, key_S^{confirm})$. Only ClientHello and ServerHello are unprotected." },
    { id: "u6-tf-psk-optional", type: "tf", lecture: 6, topic: "tls", origin: "variant",
      source: "Lecture VI, slide 10", difficulty: 2,
      statement: "In the TLS 1.3 flow on the slides, pre_shared_key is marked as optional in both the ClientHello and the ServerHello.",
      answer: true,
      explanation: "Both messages carry the field with an asterisk, like key_share, signature_algorithms and psk_key_exchange_modes in the ClientHello. The asterisk marks optional fields, and the server echoes the chosen pre-shared key in its own hello." },
    { id: "u6-tf-grover-hmac", type: "tf", lecture: 6, topic: "tls", origin: "variant",
      source: "Lecture VI, slide 44", difficulty: 2,
      statement: "Grover's quadratic speedup leaves the integrity guarantees of TLS unaffected, because HMAC is built from a hash function rather than from a block cipher.",
      answer: false,
      explanation: "The slide states the opposite: Grover also challenges hash-based message authentication codes, so the integrity side is affected as well. The premise about HMAC being hash-based is true, but it does not protect it." },
    { id: "u6-tf-g1-independent", type: "tf", lecture: 6, topic: "tls", origin: "variant",
      source: "Lecture VI, hybrid-encryption proof deck, slide 5", difficulty: 3,
      statement: "In game $G_1$ of the hybrid proof, the key encapsulated in the ElGamal part is chosen independently of the key that encrypts the message.",
      answer: true,
      explanation: "Two keys $K_0$ and $K_1$ are sampled: $K_1$ is encapsulated in $\\langle c_1, c_2 \\rangle$ while $K_0$ encrypts $m_b$. That independence is what lets the second reduction embed the symmetric challenge without knowing the encapsulated key." }
  );
})();
