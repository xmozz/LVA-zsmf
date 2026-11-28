/* Unit %d — additional exam-style quiz items (generated 2026-11).
 * Same material as the lecture, written as variants of the slide content.
 * Loaded automatically as the continuation file of unit-3.js
 * (see js/loader.js: X-b.js follows X.js).
 */
(function () {
  const add = (...items) => (window.TRAINER_BANK = window.TRAINER_BANK || []).push(...items);

  add(
    { id: "u3-mc-fp-sources", type: "mc", lecture: 3, topic: "fingerprinting", origin: "variant",
      source: "Lecture III, slide 7", difficulty: 1,
      question: "Which group lists properties that the lecture names as sources of a device fingerprint?",
      options: [
        "Installed fonts, screen resolution and clock skew.",
        "Cookie values, ETag headers and local storage entries.",
        "DNS resolver address, TLS version and TCP sequence numbers.",
        "Browser history, bookmarks and saved form entries."
      ],
      correct: 0,
      explanation: "The lecture lists system properties such as fonts, screen resolution, clock skew, battery status, audio settings, operating system and browser language. Cookie and storage values are state, not device properties, and browsing history is not exposed to sites." },
    { id: "u3-mc-fp-consent-gap", type: "mc", lecture: 3, topic: "fingerprinting", origin: "variant",
      source: "Lecture III, slide 8", difficulty: 2,
      question: "Why does fingerprinting face weaker legal constraints than cookie-based tracking?",
      options: [
        "Because it collects only data that has already been anonymised.",
        "Because browsers cannot store the resulting identifier on the device.",
        "Because many jurisdictions require no consent for it and lack global rules.",
        "Because it is covered by the same consent banner as cookies."
      ],
      correct: 2,
      explanation: "The lecture names legal and regulatory gaps as one reason fingerprinting is possible: unlike cookies it needs no user consent in many jurisdictions, and no robust global regulation exists. Fingerprinting does not anonymise the data; it links it to a device." },
    { id: "u3-mc-fp-firefox-containers", type: "mc", lecture: 3, topic: "fp-defense", origin: "variant",
      source: "Lecture III, slide 23", difficulty: 2,
      question: "Which Firefox feature is described as separating browsing for bank, work and personal use?",
      options: [
        "The Disconnect ruleset",
        "Enhanced Tracking Protection",
        "Firefox Sync",
        "Multi-Account Containers"
      ],
      correct: 3,
      explanation: "Multi-Account Containers keep such contexts apart so that they do not share state. Enhanced Tracking Protection uses a separate cookie context, but the bank, work and personal example belongs to containers." },
    { id: "u3-mc-fp-brave-random", type: "mc", lecture: 3, topic: "fp-defense", origin: "variant",
      source: "Lecture III, slide 23", difficulty: 2,
      question: "How does Brave counter fingerprinting according to the lecture?",
      options: [
        "It blocks all JavaScript before a page is rendered.",
        "It randomises fingerprints and offers Tor-browser tabs.",
        "It relies on the Disconnect ruleset and containers.",
        "It strips the User-Agent and Accept-Language headers."
      ],
      correct: 1,
      explanation: "Brave randomises fingerprints and provides Tor-browser tabs as an improvement over private mode. Removing all JavaScript or all identifying headers is not what the slide describes." },
    { id: "u3-mc-fp-abp-acceptable", type: "mc", lecture: 3, topic: "fp-defense", origin: "variant",
      source: "Lecture III, slide 24", difficulty: 3,
      question: "Why is AdBlock Plus only a limited defence despite its popularity?",
      options: [
        "It requires a paid subscription for tracker blocking.",
        "It works only inside private browsing windows.",
        "It uses a fixed blacklist that cannot be updated.",
        "Its Acceptable Ads are enabled by default, so some ads pass."
      ],
      correct: 3,
      explanation: "Since 2012 AdBlock Plus has run an Acceptable Ads programme that is enabled by default, so not every ad is removed. The other options describe restrictions the lecture does not attribute to it." },
    { id: "u3-mc-cen-gfw-evolution", type: "mc", lecture: 3, topic: "censorship", origin: "variant",
      source: "Lecture III, slide 53", difficulty: 1,
      question: "How did the Great Firewall evolve according to the lecture's measurement section?",
      options: [
        "From keyword filtering to pure IP blocking.",
        "From domain fronting to encrypted Client Hello.",
        "From basic IP blocking to deep packet inspection and HTTPS interception.",
        "From BGP hijacking to search engine deindexing."
      ],
      correct: 2,
      explanation: "The lecture states that the GFW started with basic IP blocking and moved to sophisticated techniques such as deep packet inspection and HTTPS interception. The other options reverse the direction or name unrelated mechanisms." },
    { id: "u3-mc-cen-blocking-vs-detection", type: "mc", lecture: 3, topic: "censorship", origin: "variant",
      source: "Lecture III, slide 42", difficulty: 2,
      question: "Which of these is a blocking method rather than a detection method?",
      options: [
        "DNS response injection",
        "SNI analysis in the TLS handshake",
        "Inspection of DNS query contents",
        "Detection of proxy protocol signatures"
      ],
      correct: 0,
      explanation: "Censorship splits into detection and blocking: DNS response injection is listed among the blocking methods, while SNI analysis, DNS query inspection and proxy signature detection are ways of detecting traffic." },
    { id: "u3-mc-cen-url-filtering", type: "mc", lecture: 3, topic: "censorship", origin: "variant",
      source: "Lecture III, slides 51-52", difficulty: 2,
      question: "Which statement about URL filtering matches the lecture?",
      options: [
        "It is a niche method used mainly by small academic networks.",
        "It works only when the traffic is already encrypted end to end.",
        "It cannot be combined with DNS tampering or TLS interception.",
        "It is common, ISP-level and often paired with DNS tampering."
      ],
      correct: 3,
      explanation: "URL filtering is described as one of the most commonly used censorship methods worldwide, implemented at ISP level and often combined with DNS tampering or TLS interception. It is bypassed with VPNs, Tor or DNS-over-HTTPS." },
    { id: "u3-mc-cir-meek-cloud", type: "mc", lecture: 3, topic: "circumvention", origin: "variant",
      source: "Lecture III, slide 67", difficulty: 1,
      question: "Which FEP disguises its traffic by routing it through cloud services?",
      options: [
        "obfs4",
        "meek",
        "Shadowsocks",
        "OpenVPN"
      ],
      correct: 1,
      explanation: "The lecture lists meek as the transport that hides traffic by routing it through cloud services. obfs4 disguises the protocol shape, Shadowsocks is a secure SOCKS5 proxy, and OpenVPN is a conventional VPN." },
    { id: "u3-tf-cen-chokepoints", type: "tf", lecture: 3, topic: "censorship", origin: "variant",
      source: "Lecture III, slide 38", difficulty: 2,
      statement: "Internet censorship is feasible partly because governments and ISPs control key infrastructure and can filter traffic at choke points.",
      answer: true,
      explanation: "The lecture gives centralized control of key infrastructure as the first reason censorship is possible, alongside technical vulnerabilities and legal frameworks." },
    { id: "u3-tf-cen-bgp-dos", type: "tf", lecture: 3, topic: "censorship", origin: "variant",
      source: "Lecture III, slide 46", difficulty: 2,
      statement: "BGP hijacking censors content by overwhelming the target server with traffic until it fails.",
      answer: false,
      explanation: "Overwhelming a server is a denial-of-service attack. BGP hijacking instead redirects traffic through compromised routes." },
    { id: "u3-tf-cen-xss-network", type: "tf", lecture: 3, topic: "censorship", origin: "variant",
      source: "Lecture III, slides 49-50", difficulty: 2,
      statement: "XSS-based censorship blocks content at the network level for every user in a region.",
      answer: false,
      explanation: "XSS-based censorship acts at the browser level and can target specific users or groups, which makes it harder to detect than network-level blocking." },
    { id: "u3-tf-cir-obfs4-handshake", type: "tf", lecture: 3, topic: "circumvention", origin: "variant",
      source: "Lecture III, slide 68", difficulty: 2,
      statement: "In the lecture's comparison, obfs4 avoids the recognizable handshake pattern that TLS exposes to an observer.",
      answer: true,
      explanation: "The slide contrasting TLS and obfs4 shows obfs4 without the recognizable handshake patterns of TLS, so pattern matching has no purchase. obfs4 still does not hide traffic volume and timing." },
    { id: "u3-tf-cen-gfw-forged", type: "tf", lecture: 3, topic: "censorship", origin: "variant",
      source: "Lecture III, slide 60", difficulty: 3,
      statement: "The Great Firewall injects forged IP addresses consistently, returning the same wrong address on every attempt.",
      answer: false,
      explanation: "The injection is inconsistent: some forged addresses are used more often than others. Researchers exploit the resulting patterns and report a 99 percent bypass rate." }
  );
})();
