/**
 * Credential records.
 *
 * Hard rule for this file: nothing is listed here that was not actually earned.
 * Every entry in `credentials` is an issued certificate recorded from the
 * document itself — named provider, printed date, printed identifier, and a
 * verification link where the provider issues one. Fields the certificate does
 * not print are simply omitted. Certificates of participation say participation;
 * durations appear as printed.
 *
 * Also listed is self-directed study, evidenced by the systems and research in
 * this repository. Those tracks are listed separately as study tracks and are
 * never presented as accredited credentials.
 */

export type CredentialState = "IN PROGRESS" | "COMPLETED" | "VERIFIED" | "PLANNED";

/**
 * How a credential can be checked.
 *
 * Two mechanisms exist in this file and they are not the same thing:
 * an issuer link takes you to the provider's own verification page; a
 * certificate document is the issued certificate itself, held and viewable
 * here. A record declares which one it has so the page never implies an
 * issuer check that does not exist.
 */
export type VerificationMethod = "ISSUER LINK" | "CERTIFICATE DOCUMENT";

/** The full shape a real credential record must satisfy before it is listed. */
export interface CredentialRecord {
  id: string;
  provider: string;
  program: string;
  state: CredentialState;
  /** ISO date. Omitted while a credential is only planned. */
  date?: string;
  /** Expiration policy or date. E.g. "Does not expire". */
  expires?: string;
  topics: string[];
  skills: string[];
  learned: string;
  assessment: string;
  certificateUrl?: string;
  verificationUrl?: string;
  /** Local certificate image for internal viewer (no external redirect). */
  certificateImage?: string;
  /** The provider's own identifier printed on the certificate, if any. */
  credentialId?: string;
  /** Additional printed details, such as a QR target or issuer context. */
  notes?: string[];
  /** Which mechanism lets a visitor check this record. */
  verificationMethod?: VerificationMethod;
  relatedProject?: string;
  relatedResearch?: string;
  /** A dedicated CN2.DEV case study written for the work behind this credential. */
  relatedCaseStudy?: { label: string; href: string };
}

/**
 * Formal, issued credentials.
 *
 * Issued certificates, each recorded from the document itself. A new entry
 * appears here only after it has been issued.
 */
export const credentials: CredentialRecord[] = [
  {
    id: "cs50ai-artificial-intelligence",
    provider: "CS50 — Harvard University",
    program: "CS50AI: Introduction to Artificial Intelligence with Python",
    state: "VERIFIED",
    date: "2026-11-11",
    expires: "Does not expire",
    credentialId: "693ef47a-6151-4545-9661-add787b5ff7b",
    verificationUrl:
      "https://cs50.harvard.edu/certificates/693ef47a-6151-4545-9661-add787b5ff7b",
    certificateUrl:
      "https://cs50.harvard.edu/certificates/693ef47a-6151-4545-9661-add787b5ff7b.pdf",
    certificateImage: "/certificates/cs50ai-harvard-certificate.png",
    topics: [
      "Graph search and breadth-first search (Degrees)",
      "Minimax and adversarial search (Tic-Tac-Toe)",
      "Propositional logic and model checking (Knights)",
      "Knowledge representation and inference (Minesweeper)",
      "Markov chains and random walks (PageRank)",
      "Bayesian networks and probability (Heredity)",
      "Constraint satisfaction and backtracking (Crossword)",
      "Supervised machine learning (Shopping)",
      "Reinforcement learning and Q-learning (Nim)",
      "Computer vision and convolutional neural networks (Traffic)",
      "Context-free grammars and natural language processing (Parser)",
      "Transformer attention mechanisms (Attention)",
    ],
    skills: [
      "Python",
      "Search Algorithms",
      "Knowledge Representation",
      "Probabilistic Reasoning",
      "Optimization",
      "Machine Learning",
      "Reinforcement Learning",
      "Neural Networks",
      "Natural Language Processing",
      "Computer Vision",
    ],
    learned:
      "Twelve applied artificial intelligence projects spanning search, knowledge representation, probabilistic reasoning, optimization, machine learning, reinforcement learning, neural networks, and natural language processing. Each project implements a complete system from problem formulation through validation, establishing practical fluency in modern AI engineering techniques.",
    assessment:
      "Certificate of Completion issued by CS50, Harvard University. Twelve projects completed, each assessed against defined rubrics. Independent verification available at the certificate URL.",
    verificationMethod: "ISSUER LINK",
    relatedProject: "qrsip",
    relatedResearch: "promotion-gates",
    relatedCaseStudy: {
      label: "CS50 AI — Twelve Applied AI Projects",
      href: "/works/cs50-ai",
    },
    notes: [
      "Certificate issued November 11, 2026 — awarded from Cambridge, Massachusetts, as printed on the document.",
      "Signed by David J. Malan, Gordon McKay Professor of the Practice of Computer Science, Harvard University.",
      "All 12/12 projects completed.",
      "The verification URL printed on the certificate and encoded in its QR matches this record.",
      "Not a Harvard degree — professional certificate programme.",
    ],
  },
  {
    id: "cs50x-introduction-to-computer-science",
    provider: "CS50 — Harvard University",
    program: "CS50x: Introduction to Computer Science",
    state: "VERIFIED",
    date: "2026-10-28",
    expires: "Does not expire",
    credentialId: "67a061b2-60c1-4e24-aa33-ef02f59fdbdc",
    verificationUrl: "https://certificates.cs50.io/67a061b2-60c1-4e24-aa33-ef02f59fdbdc",
    certificateUrl: "https://certificates.cs50.io/67a061b2-60c1-4e24-aa33-ef02f59fdbdc.pdf",
    topics: [
      "Computational thinking, algorithmic complexity and Big O notation",
      "Low-level memory management, pointers, and memory layout in C",
      "Data structures: linked lists, hash tables, tries, binary search trees",
      "Algorithms: linear and binary search, sorting (merge, selection, bubble)",
      "Web development, HTTP protocols, API integration, and SQL relational databases",
      "Software engineering with Python, Flask, and deterministic test harnesses",
      "Ten problem sets spanning low-level and high-level systems, plus a comprehensive final project",
    ],
    skills: [
      "C",
      "Python",
      "SQL",
      "Data Structures",
      "Algorithms",
      "Memory Management",
      "Computational Thinking",
      "Flask",
      "Software Engineering",
    ],
    learned:
      "Working through CS50x from manual byte manipulation, pointers, and heap allocations in C to full-stack systems with Python and relational SQL established a rigorous, first-principles foundation for high-performance software engineering and algorithmic analysis.",
    assessment:
      "Certificate of Completion issued by CS50, Harvard University, awarded by David J. Malan for completing ten problem sets and a capstone project.",
    verificationMethod: "ISSUER LINK",
    relatedProject: "bustub-engine",
    relatedResearch: "deterministic-tie-breaking",
    notes: [
      "Awarded by David J. Malan, Gordon McKay Professor of the Practice of Computer Science, Harvard University.",
      "Credential does not expire.",
      "Credential ID: 67a061b2-60c1-4e24-aa33-ef02f59fdbdc.",
    ],
  },
  {
    id: "wqu-data-science-lab",
    provider: "WorldQuant University",
    program: "Data Science Lab",
    state: "VERIFIED",
    date: "2026-10-15",
    topics: ["Data science lab — applied, project-based completion programme"],
    skills: ["Data science applied end to end in a lab setting"],
    learned:
      "Working through the lab end to end turned data into an analysis that had to stand on its own evidence — every step producing something inspectable, not just described.",
    assessment: "Certificate of Completion issued by WorldQuant University.",
    certificateUrl: "/credentials/worldquant-data-science-lab.pdf",
    verificationMethod: "CERTIFICATE DOCUMENT",
    relatedProject: "apex-quant-engine",
    relatedResearch: "backtest-overfitting",
    notes: [
      "The certificate prints the recipient name and the issue date (Oct 15, 2026).",
      "The companion digital badge for this completion sits in the badges section below.",
    ],
  },
  {
    id: "datateach-gen-ai-internship",
    provider: "DataTeach.ai",
    program: "Gen-AI Internship",
    state: "VERIFIED",
    date: "2026-10-11",
    credentialId: "DT1174",
    certificateImage: "/certificates/datateach-genai-internship-certificate.png",
    topics: ["Generative AI — internship programme"],
    skills: ["Generative AI applied in an internship setting"],
    learned:
      "Building with generative AI in an internship format — the difference between prompting a model and shipping something around one.",
    assessment: "Certificate of completion issued for the internship programme.",
    verificationMethod: "CERTIFICATE DOCUMENT",
    relatedProject: "qrsip",
    relatedResearch: "promotion-gates",
  },
  {
    id: "quantconnect-us-equities-101",
    provider: "QuantConnect",
    program: "US Equities 101 Boot Camp for Algorithmic Trading",
    state: "VERIFIED",
    date: "2026-09-21",
    certificateImage: "/certificates/quantconnect-us-equities-101-certificate.png",
    topics: ["US equities fundamentals (US Equities 101)", "Algorithmic trading boot camp track"],
    skills: ["Algorithmic trading concepts applied to US equities"],
    learned:
      "The boot camp connected the market-data and backtesting work I already do to how US equity sessions and orders actually fit together.",
    assessment: "Certificate of completion issued for the boot camp.",
    verificationMethod: "CERTIFICATE DOCUMENT",
    relatedProject: "apex-quant-engine",
    relatedResearch: "regime-dependence",
    notes: ["The QR printed on the certificate resolves to quantconnect.com/learning."],
  },
  {
    id: "reliance-ai-data-engineer",
    provider: "Reliance Foundation Skilling Academy — via Skill India Digital (NSDC)",
    program: "AI Data Engineer Certificate Programme",
    state: "VERIFIED",
    date: "2026-07-03",
    topics: ["AI data engineering — 210-hour certificate programme"],
    skills: ["AI data engineering"],
    learned:
      "The 210-hour programme put structure around data engineering for AI systems: pipelines designed for models, not just reports.",
    assessment: "Certificate of Completion for the 210-hour online skilling course.",
    verificationMethod: "ISSUER LINK",
    relatedProject: "market-data-replay",
    relatedResearch: "decimal-arithmetic",
    verificationUrl:
      "https://api-fe.skillindiadigital.gov.in/api/registry-course/getCertificatePresignedUrl/2025080842904947-f09bf277-3615-45db-8ebb-65ea222ac556",
    notes: ["210 hours of coursework as printed on the certificate."],
  },
  {
    id: "sfj-generative-ai-ml",
    provider: "SFJ Business Solutions — via Skill India Digital Hub (NSDC)",
    program: "Introduction on Generative AI – Artificial Intelligence and Machine Learning",
    state: "VERIFIED",
    date: "2026-07-03",
    topics: [
      "Generative AI",
      "Artificial intelligence and machine learning",
      "Aligned to QP SSC/Q8108 · NSQF level 7",
    ],
    skills: ["Generative AI, AI and machine learning (NSQF 7 alignment)"],
    learned:
      "Fifteen hours structured around what generative AI is actually doing under the hood — the machine-learning foundations that keep the hype honest.",
    assessment: "Certificate of Participation for the 15-hour online skilling course.",
    verificationMethod: "ISSUER LINK",
    relatedProject: "qrsip",
    relatedResearch: "promotion-gates",
    verificationUrl:
      "https://api-fe.skillindiadigital.gov.in/api/registry-course/getCertificatePresignedUrl/2025080842904947-755cb06d-8412-4fc1-b5ef-0ae95a32f059",
    notes: ["15 hours of coursework as printed on the certificate."],
  },
  {
    id: "nasscom-ai-devops-analyst",
    provider: "NASSCOM — via Skill India Digital Hub (NSDC)",
    program: "AI DevOps Analyst",
    state: "VERIFIED",
    date: "2026-07-03",
    topics: ["AI DevOps — online skilling course"],
    skills: ["AI DevOps (course exposure)"],
    learned:
      "It gave me the vocabulary of AI delivery pipelines — the names for things I was already assembling by hand.",
    assessment: "Certificate of Participation for the 1-hour online skilling course.",
    verificationMethod: "ISSUER LINK",
    relatedProject: "market-data-replay",
    relatedResearch: "lookahead-bias",
    verificationUrl:
      "https://api-fe.skillindiadigital.gov.in/api/registry-course/getCertificatePresignedUrl/2025080842904947-6d136b29-9b3a-4b26-9d76-b05369cb648c",
    notes: ["1 hour of coursework as printed on the certificate."],
  },
  {
    id: "nsdc-data-engineering-analyst",
    provider: "National Skill Development Corporation (NSDC) — Skill India Digital Hub",
    program: "Data Engineering Analyst",
    state: "VERIFIED",
    date: "2025-08-07",
    credentialId: "NSDC/DE/2025/100190",
    topics: [
      "National Occupational Standards — Data Engineering and Analysis (SSC/Q1005), version 4.0",
    ],
    skills: ["Data engineering and analysis as defined by the Skill India occupational standard"],
    learned:
      "Studying against a published occupational standard gave me a fixed reference point: data work measured against what the standard defines, not against what happens to run.",
    assessment: "Certificate of Achievement issued for completing the standard.",
    verificationMethod: "ISSUER LINK",
    relatedProject: "billing-data-gateway",
    relatedResearch: "decimal-arithmetic",
    verificationUrl:
      "https://api-fe.skillindiadigital.gov.in/api/registry-course/getCertificatePresignedUrl/2025080842904947-30abc684-c033-40a9-836b-caa3d4b7be33",
    notes: [
      "Developed by the Microsoft Industry Skill Accelerator in collaboration with NASSCOM under NSDC's Innovation, Research and Development initiative.",
    ],
  },
  {
    id: "unstop-python-dsa",
    provider: "Unstop",
    program: "Python DSA",
    state: "COMPLETED",
    certificateImage: "/certificates/unstop-python-dsa-certificate.png",
    topics: ["Python", "Data structures and algorithms"],
    skills: ["Data structures and algorithms implemented in Python"],
    learned:
      "Revisiting data structures and algorithms in Python made the everyday implementation choices — when a dict, when a list, when a heap — deliberate instead of habitual.",
    assessment: "Course completion certificate for the Python DSA track.",
    verificationMethod: "CERTIFICATE DOCUMENT",
    relatedProject: "bustub-engine",
    notes: ["The certificate carries an Unstop verification QR."],
  },
];

/** Issuer-issued digital badges, displayed as issued (image + printed labels). */
export interface CredentialBadge {
  id: string;
  provider: string;
  /** The title exactly as the badge prints it. */
  label: string;
  /** The status word printed on the badge. */
  status: string;
  image: string;
  imageAlt: string;
  /** The credential record this badge accompanies, if any. */
  credentialId?: string;
}

/**
 * Digital badges earned alongside issued certificates. The badge artwork and
 * its printed labels are reproduced as issued; nothing is added or reworded.
 */
export const credentialBadges: CredentialBadge[] = [
  {
    id: "wqu-data-science-application",
    provider: "WorldQuant University",
    label: "Data Science Application",
    status: "COMPLETED",
    image: "/images/badge-wqu-data-science-application.png",
    imageAlt:
      "WorldQuant University digital badge — Data Science Application, Completed",
    credentialId: "wqu-data-science-lab",
  },
];

export interface StudyTrack {
  id: string;
  index: string;
  title: string;
  state: "ONGOING" | "PLANNED";
  focus: string;
  method: string[];
  evidenceProject?: string;
  evidenceResearch?: string;
}

/**
 * Self-directed study, evidenced by the archive.
 *
 * These are NOT credentials. They carry no provider, no certificate and no
 * assessment — they are a record of what is being studied and, crucially, of
 * where that study has already produced working systems.
 */
export const studyTracks: StudyTrack[] = [
  {
    id: "deterministic-simulation",
    index: "01",
    title: "DETERMINISTIC SIMULATION & BACKTESTING",
    state: "ONGOING",
    focus:
      "Building backtest harnesses whose outputs are reproducible run to run, and understanding the limits of what reproducibility proves.",
    method: [
      "Read the primary literature on backtest overfitting and multiple-comparison correction.",
      "Implement the harness, then deliberately break determinism and observe which false results appear.",
      "Record negative results rather than deleting the configurations that produced them.",
    ],
    evidenceProject: "apex-quant-engine",
    evidenceResearch: "backtest-overfitting",
  },
  {
    id: "market-data-integrity",
    index: "02",
    title: "MARKET-DATA INTEGRITY & POINT-IN-TIME CORRECTNESS",
    state: "ONGOING",
    focus:
      "Treating information-flow correctness as an infrastructure property rather than a discipline the researcher must remember.",
    method: [
      "Audit every read path in the data layer for reachable future information.",
      "Write adversarial tests that attempt to extract the future rather than tests that confirm correct behaviour.",
      "Compare exact decimal storage against float storage through aggregation and joins.",
    ],
    evidenceProject: "market-data-replay",
    evidenceResearch: "lookahead-bias",
  },
  {
    id: "structural-risk",
    index: "03",
    title: "STRUCTURAL RISK & TRADE ADMISSION",
    state: "ONGOING",
    focus:
      "Moving risk controls before order construction so that caps and floors define the trade population instead of annotating it.",
    method: [
      "Derive position size from stop distance and the risk cap so the cap is structural.",
      "Model fees and slippage explicitly and filter setups on a cost budget before execution.",
      "Design the ablation study that would attribute contribution to each individual control.",
    ],
    evidenceProject: "automated-trading-os",
    evidenceResearch: "risk-first-sizing",
  },
  {
    id: "systems-performance",
    index: "04",
    title: "SYSTEMS PERFORMANCE — C11 & POSIX",
    state: "ONGOING",
    focus:
      "Learning low-level throughput engineering: memory-mapped I/O, eliminating serialization, and measuring honestly on a published harness.",
    method: [
      "Build zero-dependency tools in C11 against the POSIX API rather than reaching for a framework.",
      "Project memory address pages over input to read records in place.",
      "Publish the benchmark methodology alongside the number so the context travels with the claim.",
    ],
    evidenceProject: "billing-data-gateway",
  },
  {
    id: "research-governance",
    index: "05",
    title: "RESEARCH GOVERNANCE & EXPERIMENT DESIGN",
    state: "ONGOING",
    focus:
      "Designing experiment workflows where nothing reaches promotion without a verified artifact and a documented limitation.",
    method: [
      "Fix the sequence: hypothesis, experiment, verification, artifact, report, promotion.",
      "Make the gate structural so a claim cannot be argued past verification.",
      "Test the gate's own integrity, not only the experiments that pass through it.",
    ],
    evidenceProject: "qrsip",
    evidenceResearch: "promotion-gates",
  },
  {
    id: "exact-arithmetic",
    index: "06",
    title: "EXACT ARITHMETIC IN FINANCIAL COMPUTATION",
    state: "ONGOING",
    focus:
      "Understanding where binary floating point corrupts market data and making that trade-off deliberately rather than by default.",
    method: [
      "Trace representation error through ingestion, storage, aggregation and joins.",
      "Quantify the throughput cost of exact decimal arithmetic at research scale.",
      "Decide the trade-off on the basis of the workload rather than convention.",
    ],
    evidenceProject: "market-data-replay",
    evidenceResearch: "decimal-arithmetic",
  },
];

export interface FormalEducationRecord {
  id: string;
  degree: string;
  institution: string;
  status: "CURRENTLY PURSUING" | "COMPLETED";
  standing: string;
  rollNumber?: string;
  score?: string;
  verificationUrl?: string;
  verificationLabel?: string;
  note: string;
}

/**
 * Formal academic education.
 * Recorded strictly from verified academic records and issued marks memos.
 */
export const formalEducation: FormalEducationRecord[] = [
  {
    id: "braou-bcom",
    degree: "Bachelor of Commerce (B.Com Computers)",
    institution: "Dr. B.R. Ambedkar Open University (BRAOU), Hyderabad",
    status: "CURRENTLY PURSUING",
    standing: "Specialized in AI, Automation, Multitasking & Finance / Quant",
    note: "Pursuing an undergraduate B.Com (Computers) degree alongside my engineering work, with a focus on AI, automation, multitasking, and financial/quantitative systems.",
  },
  {
    id: "tsbie-intermediate",
    degree: "Intermediate (10+2) — Second Year (General)",
    institution: "Telangana State Board of Intermediate Education (TGBIE), Hyderabad",
    status: "COMPLETED",
    standing: "March 2024 · BiPC · English Medium",
    rollNumber: "2445217862",
    score: "B Grade · 740 / 1000",
    verificationUrl: "https://tgbie.cgg.gov.in",
    verificationLabel: "VERIFY INTER MEMO ON TGBIE PORTAL ↗",
    note: "Completed the Intermediate Public Examination (March 2024). Use Roll / Regd. No. 2445217862 on the official Telangana State Board of Intermediate Education portal to view or verify the marks memo.",
  },
  {
    id: "bse-ssc-vocational",
    degree: "S.S.C. Vocational Course — IT / ITeS",
    institution: "Board of Secondary Education, Telangana State · TS Model School, Sirikonda",
    status: "COMPLETED",
    standing: "May 2022 · First Division",
    rollNumber: "2205502127",
    score: "75 / 100",
    verificationUrl: "https://bse.telangana.gov.in",
    verificationLabel: "VERIFY ON BSE TELANGANA PORTAL ↗",
    note: "Completed the S.S.C. Vocational Course in Information Technology & ITeS (May 2022). Use Roll No. 2205502127 on the official Board of Secondary Education, Telangana portal.",
  },
  {
    id: "bse-ssc-regular",
    degree: "Secondary School Certificate (SSC — Regular)",
    institution: "Board of Secondary Education, Telangana State · TS Model School, Sirikonda",
    status: "COMPLETED",
    standing: "May 2022 · English Medium",
    rollNumber: "2205112157",
    score: "CGPA 8.7",
    verificationUrl: "https://bse.telangana.gov.in",
    verificationLabel: "VIEW / VERIFY SSC MEMO ONLINE ↗",
    note: "Completed the Secondary School Certificate Examination (May 2022) with 8.7 CGPA. Tap the official portal link with Roll No. 2205112157 to view or verify the SSC memo online.",
  },
];

export const credentialStates: { state: CredentialState; meaning: string }[] = [
  { state: "PLANNED", meaning: "Intended, not yet started." },
  { state: "IN PROGRESS", meaning: "Started, not yet finished." },
  { state: "COMPLETED", meaning: "Finished, with the issuer's own record confirming it." },
  {
    state: "VERIFIED",
    meaning:
      "Independently checkable — either through an issuer verification link, or through the issued certificate document itself, which is held and viewable here. Each record declares which of the two applies.",
  },
];
