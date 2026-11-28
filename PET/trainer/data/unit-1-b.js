/* Unit %d — additional exam-style quiz items (generated 2026-11).
 * Same material as the lecture, written as variants of the slide content.
 * Loaded automatically as the continuation file of unit-1.js
 * (see js/loader.js: X-b.js follows X.js).
 */
(function () {
  const add = (...items) => (window.TRAINER_BANK = window.TRAINER_BANK || []).push(...items);

  add(
    { id: "u1-mc-personal-privacy-parts", type: "mc", lecture: 1, topic: "privacy-foundations", origin: "variant",
      source: "Lecture I, slide 7", difficulty: 1,
      question: "The lecture groups three areas under Personal Privacy. Which set is correct?",
      options: [
        "Physical privacy, territorial privacy and data privacy",
        "Physical privacy, informational privacy and communications privacy",
        "Informational privacy, organizational privacy and legal privacy",
        "Medical privacy, financial privacy and communications privacy"
      ],
      correct: 1,
      explanation: "Physical, informational and communications privacy are the three children of Personal Privacy. Territorial, data, organizational and legal privacy sit beside it at the top level, and medical privacy is a child of informational privacy, not of personal privacy directly." },
    { id: "u1-mc-informational-subareas", type: "mc", lecture: 1, topic: "privacy-foundations", origin: "variant",
      source: "Lecture I, slide 7", difficulty: 1,
      question: "Medical privacy, financial privacy and psychological privacy are sub-areas of which area of the lecture's privacy tree?",
      options: [
        "Communications privacy",
        "Physical privacy",
        "Data privacy",
        "Informational privacy"
      ],
      correct: 3,
      explanation: "All three are nested under Informational Privacy, which is itself a child of Personal Privacy. Data Privacy is a separate top-level area, so it is not their parent." },
    { id: "u1-mc-pet-target-areas", type: "mc", lecture: 1, topic: "pets", origin: "variant",
      source: "Lecture I, slides 7 and 9", difficulty: 2,
      question: "Which two privacy areas does the lecture say its technical PETs mainly address?",
      options: [
        "Informational privacy and communications privacy",
        "Physical privacy and territorial privacy",
        "Organizational privacy and legal privacy",
        "Data privacy and financial privacy"
      ],
      correct: 0,
      explanation: "The course's mechanisms act primarily on informational and communications privacy. Physical and territorial privacy are not the target of the cryptographic and data-minimising techniques, and financial privacy is only one sub-area of informational privacy." },
    { id: "u1-mc-privacy-innovation", type: "mc", lecture: 1, topic: "privacy-foundations", origin: "variant",
      source: "Lecture I, slide 8", difficulty: 2,
      question: "What tension does the lecture identify between privacy and innovation?",
      options: [
        "Privacy protection is technically impossible for modern machine-learning systems.",
        "Strong privacy law forces companies to publish their trained models.",
        "Protecting personal data can restrict the functionality and business models of new technologies, for example training models on user data.",
        "Innovation always improves privacy, so the two goals never conflict."
      ],
      correct: 2,
      explanation: "The slide pairs privacy with innovation because data protection can cut into the functionality of new technology, such as model training on user data; PETs are meant to keep both. The last option inverts the tension instead of describing it." },
    { id: "u1-mc-decentralize-strategy", type: "mc", lecture: 1, topic: "pets", origin: "variant",
      source: "Lecture I, slide 9", difficulty: 3,
      question: "In the lecture's mind map of PETs, which two techniques hang directly off \"Privacy Enhancing Technologies\", without a category block in between?",
      options: [
        "Secure Multi-Party Computation (SMPC) and Zero-Knowledge Proofs (ZKPs)",
        "End-to-End Encryption and Homomorphic Encryption",
        "Mix Networks and Onion Routing (Tor)",
        "Pseudonymization and Anonymization"
      ],
      correct: 0,
      explanation: "SMPC and ZKPs are drawn as their own single nodes on the root, next to Federated Learning, TEEs, Privacy-Preserving Data Mining & ML and Differential Privacy. E2E and HE sit under Encryption Technologies, Mix Networks and Tor under Anonymous Communication Protocols, and the two anonymization techniques under Data Anonymization & Pseudonymization." },
    { id: "u1-mc-taxonomy-pairing", type: "mc", lecture: 1, topic: "pets", origin: "variant",
      source: "Lecture I, slide 9", difficulty: 2,
      question: "Which pairing of a PET category with an example technique is correct?",
      options: [
        "Data Anonymization and Pseudonymization — Mix Networks",
        "Encryption Technologies — End-to-End Encryption",
        "Federated Learning — Trusted Execution Environments",
        "Anonymous Communication Protocols — Pseudonymization"
      ],
      correct: 1,
      explanation: "Slide 9 lists end-to-end encryption under Encryption Technologies. Mix networks belong to anonymous communication protocols, TEEs are their own block, and pseudonymization sits under data anonymization and pseudonymization." },
    { id: "u1-mc-identity-management", type: "mc", lecture: 1, topic: "pets", origin: "variant",
      source: "Lecture I, slide 9", difficulty: 2,
      question: "Decentralized identifiers (DIDs) and anonymous credentials appear in the taxonomy under which block?",
      options: [
        "Anonymous Communication Protocols",
        "Data Anonymization and Pseudonymization",
        "Privacy-Preserving Identity Management",
        "Privacy-Preserving Data Mining and ML"
      ],
      correct: 2,
      explanation: "Both are listed under privacy-preserving identity management. They manage identity attributes and credentials rather than hide traffic patterns or anonymize a data record." },
    { id: "u1-mc-snowden-analogy", type: "mc", lecture: 1, topic: "privacy-foundations", origin: "variant",
      source: "Lecture I, slide 6", difficulty: 1,
      question: "Snowden compares indifference to privacy to which other attitude?",
      options: [
        "Not caring about free speech because one has nothing to say",
        "Not caring about property because one owns nothing",
        "Not caring about security because one has nothing worth stealing",
        "Not caring about health because one is never ill"
      ],
      correct: 0,
      explanation: "The quote on slide 6 says that not caring about the right to privacy because you have nothing to hide is like not caring about free speech because you have nothing to say. The other options are plausible analogies but not the one used." },
    { id: "u1-mc-taxonomy-scope", type: "mc", lecture: 1, topic: "pets", origin: "variant",
      source: "Lecture I, slide 9", difficulty: 3,
      question: "Which statement about the scope of the lecture's PET taxonomy is correct?",
      options: [
        "It contains only cryptographic techniques; non-cryptographic approaches count as legal measures.",
        "It contains only anonymization techniques, because encryption is covered in a separate course.",
        "It mixes cryptographic techniques with non-cryptographic ones such as federated learning, TEEs and differential privacy.",
        "It contains only techniques that a single user can deploy without any infrastructure."
      ],
      correct: 2,
      explanation: "The taxonomy places encryption and anonymization next to federated learning, TEEs, differential privacy, anonymous communication and identity management. The last option also contradicts the lecture's point that many PETs need infrastructure and technical skill." },
    { id: "u1-mc-pseudonymization-block", type: "mc", lecture: 1, topic: "pets", origin: "variant",
      source: "Lecture I, slide 9", difficulty: 1,
      question: "How does pseudonymization appear in the lecture's taxonomy?",
      options: [
        "As a sub-item of Data Anonymization and Pseudonymization",
        "As a sub-item of Encryption Technologies",
        "As a standalone top-level block next to Federated Learning",
        "As a sub-item of Privacy-Preserving Identity Management"
      ],
      correct: 0,
      explanation: "Anonymization and pseudonymization share one block in the taxonomy, with the two techniques listed beneath it. Identity management is a separate block, and pseudonymization is not a cryptographic encryption primitive." },
    { id: "u1-mc-exam-resources", type: "mc", lecture: 1, topic: "pets", origin: "variant",
      source: "Lecture I, slide 18", difficulty: 1,
      question: "The slides distinguish informative resources from exam resources. Which statement matches that distinction?",
      options: [
        "Both kinds are exam material, but informative resources carry fewer points.",
        "Informative resources provide background and are not exam material, while exam resources may be examined.",
        "Exam resources are only the exercise sheets; every other slide resource is informative.",
        "Informative resources are the ones that appear in the exam, because they add context."
      ],
      correct: 1,
      explanation: "Slide 18 states that informative resources give additional background and are not part of the exam, whereas exam resources contain key material likely to be examined. Option 4 reverses the two labels." },
    { id: "u1-tf-areas-exhaustive", type: "tf", lecture: 1, topic: "privacy-foundations", origin: "variant",
      source: "Lecture I, slide 7", difficulty: 1,
      statement: "The slide that lists the privacy areas presents them as a complete and exhaustive taxonomy.",
      answer: false,
      explanation: "The slide is titled Privacy Areas (Not Exhaustive); the tree is an illustration, not a closed list of every area of privacy." },
    { id: "u1-tf-territorial-personal", type: "tf", lecture: 1, topic: "privacy-foundations", origin: "variant",
      source: "Lecture I, slide 7", difficulty: 2,
      statement: "In the lecture's privacy tree, territorial privacy is a sub-area of personal privacy.",
      answer: false,
      explanation: "Territorial privacy is a top-level area beside personal, data, organizational and legal privacy. The children of personal privacy are physical, informational and communications privacy." },
    { id: "u1-tf-dp-encryption", type: "tf", lecture: 1, topic: "pets", origin: "variant",
      source: "Lecture I, slide 9", difficulty: 1,
      statement: "The lecture's taxonomy lists differential privacy under Encryption Technologies.",
      answer: false,
      explanation: "Differential privacy is drawn as its own top-level block next to encryption technologies, not as one of the encryption techniques such as end-to-end encryption or secure multi-party computation." },
    { id: "u1-tf-every-category-split", type: "tf", lecture: 1, topic: "pets", origin: "variant",
      source: "Lecture I, slide 9", difficulty: 2,
      statement: "In the lecture's mind map, every top-level PET category is further split into sub-techniques.",
      answer: false,
      explanation: "Only three categories have children: Anonymous Communication Protocols (Mix Networks, Onion Routing/Tor), Data Anonymization & Pseudonymization (Anonymization, Pseudonymization) and Privacy-Preserving Identity Management (DIDs, Anonymous Credentials). Federated Learning, TEEs, Privacy-Preserving Data Mining & ML, Differential Privacy, ZKP and SMPC are single nodes attached directly to the root." },
    { id: "u1-tf-anon-comms", type: "tf", lecture: 1, topic: "pets", origin: "variant",
      source: "Lecture I, slide 9", difficulty: 1,
      statement: "Onion routing (Tor) and mix networks both appear under anonymous communication protocols in the taxonomy.",
      answer: true,
      explanation: "Slide 9 lists onion routing and mix networks as the two examples beneath the anonymous communication protocols block." }
  );
})();
