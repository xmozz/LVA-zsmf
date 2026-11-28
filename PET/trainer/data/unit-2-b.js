/* Unit %d — additional exam-style quiz items (generated 2026-11).
 * Same material as the lecture, written as variants of the slide content.
 * Loaded automatically as the continuation file of unit-2.js
 * (see js/loader.js: X-b.js follows X.js).
 */
(function () {
  const add = (...items) => (window.TRAINER_BANK = window.TRAINER_BANK || []).push(...items);

  add(
    { id: "u2-mc-backbone", type: "mc", lecture: 2, topic: "internet", origin: "variant",
      source: "Lecture II, slides 24-25", difficulty: 1,
      question: "Which part of the infrastructure connects ISPs and major networks and relies on fiber-optic cables and satellites for global coverage?",
      options: [
        "Internet service providers, which link homes and businesses",
        "Network service providers, which form the internet backbone",
        "Authoritative DNS servers, which hold the zone data",
        "Mail servers, which relay messages between domains"
      ],
      correct: 1,
      explanation: "The backbone is operated by network service providers: they connect ISPs and major networks and carry high-speed traffic across continents. ISPs sit one level below and only connect local networks." },
    { id: "u2-mc-ipv6-bits", type: "mc", lecture: 2, topic: "internet", origin: "variant",
      source: "Lecture II, slide 27", difficulty: 1,
      question: "How long is an IPv6 address?",
      options: [
        "32 bits",
        "64 bits",
        "256 bits",
        "128 bits"
      ],
      correct: 3,
      explanation: "IPv4 addresses are 32 bit, IPv6 addresses are 128 bit, which is why they are written as eight groups of hexadecimal digits. 32 bits is the IPv4 length." },
    { id: "u2-mc-server-role", type: "mc", lecture: 2, topic: "internet", origin: "variant",
      source: "Lecture II, slide 23", difficulty: 2,
      question: "Routers already forward traffic between networks. What additional role do servers play in this topology?",
      options: [
        "They centralize resources and storage so that many devices share scalable access.",
        "They choose the lowest-latency path for each message between networks.",
        "They translate domain names into IP addresses for the local network.",
        "They hide the destination address from intermediaries along the path."
      ],
      correct: 0,
      explanation: "Servers centralize resources and data storage and answer requests from many devices, which is what makes shared, scalable access possible. Path selection is the router's job, not the server's." },
    { id: "u2-mc-dns-root-first", type: "mc", lecture: 2, topic: "internet", origin: "variant",
      source: "Lecture II, slide 29", difficulty: 2,
      question: "A resolver has no cached entry for a domain. Which server does it contact first?",
      options: [
        "The authoritative server of the domain",
        "A TLD server such as the one for .at",
        "A root server",
        "The mail server listed in the MX record"
      ],
      correct: 2,
      explanation: "Resolution walks down the hierarchy: root servers first, then the TLD server, then the authoritative server of the domain. Starting at the authoritative server would skip the delegation chain." },
    { id: "u2-mc-redirect-cleartext", type: "mc", lecture: 2, topic: "web-tracking", origin: "variant",
      source: "Lecture II, slides 32-33", difficulty: 3,
      question: "A browser requests a page over plain HTTP and the server answers 301 Moved Permanently with a location pointing to the HTTPS variant. What follows for privacy?",
      options: [
        "Nothing was exposed, because the server rewrote the request before it left the client.",
        "The first request, including its path, travelled in cleartext and was visible to intermediaries.",
        "The hostname stays hidden for the rest of the session, since the redirect precedes every request.",
        "Only the response headers were readable, while the request line was protected."
      ],
      correct: 1,
      explanation: "The redirect is itself the usual first step towards HTTPS, but the initial plaintext request and its path were already readable by anyone on the path. Only the following requests are protected." },
    { id: "u2-mc-smtp-data", type: "mc", lecture: 2, topic: "internet", origin: "variant",
      source: "Lecture II, slide 36", difficulty: 2,
      question: "In a plain SMTP session, which command announces that the message body follows?",
      options: [
        "HELO",
        "MAIL FROM",
        "RCPT TO",
        "DATA"
      ],
      correct: 3,
      explanation: "The session proceeds HELO, MAIL FROM, RCPT TO and then DATA, after which the body is transmitted and terminated by a line containing a single dot. RCPT TO only names a recipient." },
    { id: "u2-mc-email-auth", type: "mc", lecture: 2, topic: "internet", origin: "variant",
      source: "Lecture II, slide 48", difficulty: 1,
      question: "Which security goal of e-mail encryption prevents an attacker from impersonating the sender?",
      options: [
        "Confidentiality",
        "Integrity",
        "Availability",
        "Authentication"
      ],
      correct: 3,
      explanation: "Authentication verifies the identity of the sender and thus prevents spoofing. Integrity only covers undetected modification of the content in transit." },
    { id: "u2-mc-client-support", type: "mc", lecture: 2, topic: "internet", origin: "variant",
      source: "Lecture II, slide 50", difficulty: 2,
      question: "Which statement about the poor usability of PGP and S/MIME matches the lecture?",
      options: [
        "Many clients do not support them natively, and users often lack the knowledge to apply them correctly.",
        "They are supported natively everywhere, so a lost private key is the only remaining obstacle.",
        "They work only between users of the same mail provider, which limits their reach.",
        "They require a certificate authority for every single message that is sent."
      ],
      correct: 0,
      explanation: "The lecture names compatibility (not every client supports PGP or S/MIME natively) and missing user awareness alongside key setup and key management. Native support everywhere is exactly what is missing." },
    { id: "u2-mc-dns-hijack", type: "mc", lecture: 2, topic: "web-tracking", origin: "variant",
      source: "Lecture II, slide 41", difficulty: 1,
      question: "For what is DNS hijacking used according to the lecture?",
      options: [
        "To speed up resolution by keeping answers closer to the client",
        "For censorship, for injecting advertising and for further attacks",
        "To hide the queried domain from the recursive resolver",
        "To upgrade plaintext queries to DoT automatically"
      ],
      correct: 1,
      explanation: "Because DNS answers are unauthenticated plaintext, a tampered answer can censor a site, inject ads or redirect the client. It does not hide the query from the resolver; it changes the answer." },
    { id: "u2-mc-cross-site-observer", type: "mc", lecture: 2, topic: "web-tracking", origin: "variant",
      source: "Lecture II, slide 40", difficulty: 2,
      question: "Which observer can link the content a user reads across many different websites?",
      options: [
        "The ISP, based on the DNS queries it sees",
        "The operator of the website that is currently visited",
        "Ad networks and social media, via cookies and fingerprints",
        "The authoritative server of each queried domain"
      ],
      correct: 2,
      explanation: "Ad networks and social platforms are embedded on many sites, so a cookie or fingerprint links the same user across all of them. The ISP sees domains and, for HTTP, content, but not the page content of HTTPS sites." },
    { id: "u2-mc-bgp-path", type: "mc", lecture: 2, topic: "web-tracking", origin: "variant",
      source: "Lecture II, slides 46-47", difficulty: 3,
      question: "Why are BGP rerouting attacks possible?",
      options: [
        "BGP encrypts the announced paths, and a leaked key exposes the route.",
        "HTTPS hides all metadata, so routers have to guess the destination.",
        "BGP lets ISPs choose paths dynamically, so an announced path can be used even when it is not the real best one.",
        "Each domain is delegated to exactly one authoritative server."
      ],
      correct: 2,
      explanation: "BGP is what allows ISPs to pick the best path dynamically, and the same mechanism lets them announce and use a path that is not actually best. HTTPS protects content but leaves destination and volume visible." },
    { id: "u2-tf-mx-record", type: "tf", lecture: 2, topic: "internet", origin: "variant",
      source: "Lecture II, slide 30", difficulty: 1,
      statement: "The line tuwien.at mail is handled by 10 mri3.tuwien.ac.at in the output of host comes from an MX record that carries a priority value.",
      answer: true,
      explanation: "The host output lists the mail exchangers of the domain together with their priorities 10 and 20, which is exactly what MX records contain." },
    { id: "u2-tf-doh-provider-trust", type: "tf", lecture: 2, topic: "web-tracking", origin: "variant",
      source: "Lecture II, slide 44", difficulty: 2,
      statement: "With DoH, trusting a public resolver instead of the ISP removes the problem that someone can see all of a user's queries.",
      answer: false,
      explanation: "Encryption only shifts who can read the queries: the recursive resolver still sees every one of them, and a malicious DNS provider is as bad as the ISP. That is listed as a remaining problem of encrypted DNS." },
    { id: "u2-tf-smime-certs", type: "tf", lecture: 2, topic: "internet", origin: "variant",
      source: "Lecture II, slide 49", difficulty: 2,
      statement: "S/MIME uses digital certificates for encryption and signing, while PGP/GPG is based on public-key cryptography.",
      answer: true,
      explanation: "The lecture contrasts the two standards exactly this way: certificates on the S/MIME side, public-key cryptography with key distribution on the PGP side." },
    { id: "u2-tf-bgp-deliberate", type: "tf", lecture: 2, topic: "web-tracking", origin: "variant",
      source: "Lecture II, slide 47", difficulty: 2,
      statement: "Because BGP only selects the dynamically best path, an ISP cannot deliberately route foreign traffic through its own country.",
      answer: false,
      explanation: "The China Reroute Attack of 2010 is exactly such a case: an ISP used BGP hijacking to pull global traffic, including US government data, through China." },
    { id: "u2-tf-router-centralize", type: "tf", lecture: 2, topic: "internet", origin: "variant",
      source: "Lecture II, slide 23", difficulty: 2,
      statement: "Routers are the component that centralizes resources and data storage so that many devices can share them.",
      answer: false,
      explanation: "Centralizing resources and storage is the role of servers. Routers direct data between networks, cut the number of direct connections and optimize paths." }
  );
})();
