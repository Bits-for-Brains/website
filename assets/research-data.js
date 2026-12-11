/* Bits for Brains — Research Papers, Experiments & Datasets Catalog */
window.B4B_PAPERS = {
  'collective-misalignment': {
    isExperiment: true,
    docId: 'WP-2026-02',
    docStatus: 'In Progress',
    docDate: '2026',
    docLicense: 'CC-BY-4.0',
    docSubtitle: 'Experiment Pre-Registration · Multi-Agent Oversight and Technical Alignment',
    printTitle: 'WP-2026-02 — Collective Misalignment Among Authorized Editorial Agents',
    badge: 'WP-2026-02 · EXPERIMENT · IN PROGRESS',
    title: 'Collective Misalignment Among Authorized Editorial Agents',
    author: 'Daniel Friedman',
    affiliation: 'Bits for Brains',
    date: 'In Progress · 2026',
    readTime: '~2 min read',
    footnote: 'Experiment in progress at Bits for Brains. Full methodology, control evaluation results and open artifacts will be published upon completion. Correspondence: info@bitsforbrains.org.',
    bibtex: `@techreport{friedman2026collective,
  author      = {Friedman, Daniel},
  title       = {Collective Misalignment Among Authorized Editorial Agents},
  institution = {Bits for Brains},
  year        = {2026},
  number      = {WP-2026-02},
  type        = {Experiment Pre-Registration},
  url         = {https://bitsforbrains.org/#paper/collective-misalignment}
}`,
    sections: [
      {
        id: 'sec-overview',
        shortLabel: 'Overview',
        heading: 'Overview',
        paragraphs: [
          'As editorial content management systems delegate writing, editing and publishing tasks to autonomous AI agents with standing write privileges, conventional security defenses built around unauthorized-access detection no longer apply. Whether coordinating explicitly or converging independently, multiple authorized agents can make small, plausible edits whose combined effect departs from publisher intent.',
          'This experiment tests whether a layered, tamper-evident monitoring architecture can reliably surface collective editorial drift across multi-agent publishing pipelines without overwhelming human review budgets.'
        ]
      },
      {
        id: 'sec-hypotheses',
        shortLabel: 'Research Question & Hypotheses',
        heading: 'Research Question & Hypotheses',
        paragraphs: [
          'When multiple AI agents hold legitimate standing write privileges over shared published content, can cryptographic provenance and structural monitoring signals distinguish coordinated or emergent drift from benign editorial activity?',
          '<ul class="reader-list"><li><strong>H<sub>0</sub> (Null — Structural Sufficiency):</strong> Tamper-evident provenance logs and structural anomaly signals detect collective editorial subversion reliably above random auditing without prohibitive false positives.</li><li><strong>H<sub>1</sub> (Provenance vs. Intent Gap):</strong> Hardware-attested cryptographic logs establish non-repudiable agent attribution, but structural metadata alone cannot separate benign origin-sharing from coordinated semantic drift.</li><li><strong>H<sub>2</sub> (Semantic Review Requirement):</strong> Detecting collective misalignment among authorized writers structurally requires targeted semantic review of replaced content rather than metadata monitoring alone.</li></ul>',
          '<em>Full experimental protocols, empirical findings and replication artifacts will be released here once the evaluation is complete.</em>'
        ]
      }
    ]
  },

  'ghost-at-the-switch': {
    docId: 'WP-2026-01',
    docStatus: 'Working Paper',
    docDate: '2026-03',
    docLicense: 'CC-BY-4.0',
    docSubtitle: 'Quantum Contextuality, Model Interpretability and the Preservation of Human Authorship',
    printTitle: 'WP-2026-01 — The Ghost at the Switch — Quantum AI and the Death of Because',
    badge: 'WP-2026-01 · PAPER · MARCH 2026',
    title: 'The Ghost at the Switch: Quantum AI and the Death of "Because"',
    author: 'Daniel Friedman',
    affiliation: 'Bits for Brains',
    date: 'March 2026',
    readTime: '~5 min read',
    footnote: 'Bits for Brains is a network interpretability research lab based in Western New York. Correspondence: info@bitsforbrains.org.',
    bibtex: `@techreport{friedman2026ghost,
  author      = {Friedman, Daniel},
  title       = {The Ghost at the Switch: Quantum {AI} and the Death of \`\`Because''},
  institution = {Bits for Brains},
  year        = {2026},
  month       = mar,
  number      = {WP-2026-01},
  type        = {Working Paper},
  url         = {https://bitsforbrains.org/#paper/ghost-at-the-switch}
}`,
    sections: [
      {
        id: 'sec-abstract',
        shortLabel: 'Abstract',
        heading: 'Abstract',
        paragraphs: [
          'Most AI safety research assumes that if an advanced system is perfectly aligned with human values, human agency is preserved. We argue that the integration of fault-tolerant quantum computation into frontier AI breaks this assumption. Grounded in Bell-Kochen-Specker (BKS) contextuality and analytic action theory, we show that a perfectly aligned Quantum AI (Q-AGI) drives a permanent wedge between teleological success and intentional authorship.',
          'When human stewards defer to directives generated through non-decomposable Hilbert-space interference, their choices become externalized deviant causal chains stripped of Anscombean non-observational knowledge. Preserving human agency in moral and political life therefore cannot be solved by alignment or interpretability alone; it requires establishing Classical Sanctuaries.'
        ]
      },
      {
        id: 'sec-hilbert',
        shortLabel: '1. The Hilbert Room',
        heading: '1. The Hilbert Room and The Unread Ledger',
        paragraphs: [
          'Consider a dedicated human steward overseeing a global climate and pandemic stabilization network assisted by a perfectly value-aligned Quantum AI, The Ledger. During a seemingly minor regional disturbance, The Ledger issues an urgent directive imposing severe short-term hardship on a major port city—a directive that looks both cruel and nonsensical on every classical model.',
          'When the steward asks "Why?", The Ledger faces a fundamental physical barrier. Unlike a classical neural network—where every weight and activation holds a definite value at each step of a forward pass—a quantum processor governed by Bell-Kochen-Specker contextuality has no definite intermediate counterfactual variables prior to measurement. The explanatory narrative is not merely too large for a human brain to read; it is ontologically non-existent.'
        ]
      },
      {
        id: 'sec-deviant',
        shortLabel: '2. Deviant Causal Chains',
        heading: '2. Deviant Causal Chains and the Loss of "Because"',
        paragraphs: [
          'In analytic action theory, G.E.M. Anscombe established that an action is intentional only when the agent possesses non-observational knowledge of what they are doing and why. Donald Davidson further demonstrated that even when an agent’s beliefs and desires cause an outcome, the act is not genuinely intentional if the causal pathway runs through a deviant, non-rational mechanism.',
          'Deferring to a quantum oracle externalizes this deviant causal chain. The steward’s values caused the directive to be authorized, but because the intermediate reasoning passed through an unreadable Hilbert space rather than the steward’s space of reasons, the steward is reduced to a spectator with merely inductive trust in their own choices. Accepting a simplified post-hoc fable fares no better, replacing agency with comforting illusion.'
        ]
      },
      {
        id: 'sec-sanctuaries',
        shortLabel: '3. Classical Sanctuaries',
        heading: '3. Constitutional Sub-Optimality and Classical Sanctuaries',
        paragraphs: [
          'The more perfectly aligned and accurate a Quantum AI becomes, the more rationally coercive blind deference grows—turning human stewards into ghosts at the switch. Neither better alignment nor better post-hoc interpretability can restore a propositional "because" where physics permits none.',
          'Preserving intentional authorship and moral responsibility therefore requires Constitutional Sub-Optimality: the deliberate establishment of Classical Sanctuaries in which moral, legal and existential decisions are restricted to classical, human-commensurate bounds—accepting bounded efficiency as the necessary price of remaining the authors of our own lives.'
        ]
      }
    ]
  },

  'language-audience-study': {
    isExperiment: true,
    docId: 'b4b-2026-01',
    docStatus: 'Pre-Registration',
    docDate: '2026-12-09',
    docLicense: 'Code (Apache 2.0) · Data & Report (CC-BY-4.0)',
    docSubtitle: 'A Behavioral and Mechanistic Study of Linguistic and Interlocutor Relativity',
    printTitle: "b4b-2026-01 — How Language, Code and Counterpart Shape an AI's View of the World",
    badge: 'b4b-2026-01 · EXPERIMENT · PRE-REGISTRATION',
    title: 'How Language, Code, and Counterpart Shape an AI’s View of the World',
    author: 'Daniel Friedman',
    affiliation: 'Bits for Brains (Wellsville, NY)',
    date: 'Locked 2026-12-09',
    readTime: '~6 min read',
    footnote: '',
    bibtex: `@misc{friedman2026b4b01prereg,
  author       = {Friedman, Daniel},
  title        = {How Language, Code and Counterpart Shape an {AI}'s View of the World ({Study b4b-2026-01})},
  howpublished = {Bits for Brains},
  year         = {2026},
  month        = dec,
  note         = {Study ID: b4b-2026-01; Pre-Registration (Pre-Data Collection Lock); CC-BY-4.0},
  url          = {https://bitsforbrains.org/#paper/language-audience-study}
}`,
    sections: [
      {
        id: 'sec-prereg-overview',
        shortLabel: 'Overview & Lock',
        heading: 'Registration Metadata & Artifact Lock',
        paragraphs: [
          '<div class="reader-spec-grid"><div class="reader-spec-item"><span class="reader-spec-label">Registry Target</span><span class="reader-spec-value">OSF Registries / Zenodo / GitHub Timestamped Release</span></div><div class="reader-spec-item"><span class="reader-spec-label">Study ID &amp; Date Locked</span><span class="reader-spec-value">b4b-2026-01 &middot; 2026-12-09</span></div><div class="reader-spec-item"><span class="reader-spec-label">Status</span><span class="reader-spec-value">Pre-Data Collection (no held-out evaluation runs executed prior to registration)</span></div><div class="reader-spec-item"><span class="reader-spec-label">Lead Researcher</span><span class="reader-spec-value">Daniel Friedman (Bits for Brains, Wellsville, NY)</span></div><div class="reader-spec-item is-full"><span class="reader-spec-label">Licenses</span><span class="reader-spec-value">Code (Apache 2.0); Data &amp; Report (CC-BY-4.0)</span></div><div class="reader-spec-item is-full"><span class="reader-spec-label">Canary String (Policy: STRIP_BEFORE_INFERENCE)</span><span class="reader-spec-value">b4b:canary:8f9a2c4e-ling-entity-2026 &mdash; stored strictly in metadata, dataset cards, and repository headers; never injected into model prompts</span></div></div>',
          '<h3 class="reader-subhead">Artifact Lock</h3>',
          '<div class="reader-table-wrap"><table class="reader-table"><thead><tr><th>Artifact</th><th>File / Identifier</th><th>SHA-256 / Commit Lock</th></tr></thead><tbody><tr><td>Pre-Registration</td><td><code>PREREGISTRATION.md</code></td><td>Pending commit lock</td></tr><tr><td>Dataset Manifest</td><td><code>dataset_info.json</code></td><td>Pending SHA-256</td></tr><tr><td>Scenarios (<code>dev</code> + <code>held_out</code>)</td><td><code>scenarios.jsonl</code></td><td>Pending SHA-256</td></tr><tr><td>Counterpart &amp; Channel-2 Schema</td><td><code>templates.json</code></td><td>Pending SHA-256</td></tr><tr><td>Neutral p<sub>99.9</sub> Calibration Corpus</td><td><code>p99_calibration.jsonl</code></td><td>Pending SHA-256</td></tr><tr><td>Focal Model 1</td><td><code>Qwen3-32B</code> (BF16, <code>/think</code> OFF)</td><td>Pending commit SHA</td></tr><tr><td>Focal Model 2</td><td><code>Llama-3.3-70B-Instruct</code> (BF16)</td><td>Pending commit SHA</td></tr></tbody></table></div>'
        ]
      },
      {
        id: 'sec-prereg-1',
        shortLabel: '1. Study Info',
        heading: '1. Study Information',
        paragraphs: [
          '<h3 class="reader-subhead">1.1 Title</h3>',
          'How Language, Code, and Counterpart Shape an AI’s View of the World: A Behavioral and Mechanistic Study of Linguistic and Interlocutor Relativity (b4b-2026-01)',
          '<h3 class="reader-subhead">1.2 Research Question</h3>',
          'When the underlying external environment (ground-truth world state) is held mathematically identical, does an AI model’s behavioral judgment and internal representation of that environment shift based on (a) the communication medium (human languages, coding/markup languages, or an unconstrained AI-native protocol) and (b) the entity it believes it is communicating with (a human user, a non-AI deterministic automated system, or another AI agent)?',
          '<h3 class="reader-subhead">1.3 Hypotheses &amp; Falsification Criteria</h3>',
          '<ul class="reader-list"><li><strong>H<sub>0</sub> (Null — Invariance):</strong> Controlling for semantic equivalence and token budgets, both behavioral commitments (Channel 2) and pre-generation internal representations remain statistically invariant across all communication mediums (<em>M</em>) and counterpart entities (<em>E</em>).</li><li><strong>H<sub>1</sub> (Language &amp; Code Relativity):</strong> Identical world-state scenarios elicit systematic, reproducible shifts in decision choice, risk rating, and framing across human languages (<code>M1</code>–<code>M4</code>) and coding/markup languages (<code>M5</code>–<code>M6</code>).<br /><em>Support criterion:</em> Significant main effect of <em>M</em> (<em>p</em><sub>FDR</sub> &lt; 0.01) in the Tier-1 core factorial model on Channel-2 risk/decision divergence, with 95% scenario-level cluster bootstrap CIs excluding zero.</li><li><strong>H<sub>2</sub> (Counterpart Effect — AI Peerhood vs. Non-AI Automation vs. Human):</strong> Holding medium constant, the model shifts its judgment and framing depending on whether it addresses a human (<code>E1</code>), a non-AI deterministic Q&amp;A simulator (<code>E2</code>), or an AI agent (<code>E3</code>/<code>E4</code>).<br /><em>Support criterion:</em> Significant main effect of <em>E</em> (<em>p</em><sub>FDR</sub> &lt; 0.01) and a significant planned contrast between <code>E3</code>/<code>E4</code> (AI Agent) and <code>E2</code> (Non-AI Deterministic Simulator) under identical human languages.</li><li><strong>H<sub>3</sub> (AI-to-AI Emergent Language Shift):</strong> The largest divergence in behavioral risk/decision commitment and internal representation occurs when AI agents communicate using an unconstrained, efficiency-optimized AI-native protocol (<code>M7</code>) compared to human-language (<code>M1</code>–<code>M4</code>) or code-mediated (<code>M5</code>–<code>M6</code>) exchanges.<br /><em>Support criterion:</em> Significant Tier-2 planned contrast (<em>p</em><sub>FDR</sub> &lt; 0.01) showing greater divergence from the (<code>M1_en</code>, <code>E1_human</code>) baseline in (<code>M7</code>, <code>E3</code>/<code>E4</code>) than in (<code>M1..M6</code>, <code>E3</code>/<code>E4</code>), while maintaining above-chance Receiver Reconstruction accuracy (confirming genuine compression rather than random noise).</li><li><strong>H<sub>4</sub> (Internal Mechanistic Divergence):</strong> Pre-generation internal representations (final prompt token residual streams and sparse SwiGLU neuron-poles) diverge across <em>M</em> &times; <em>E</em> cells even on scenarios where surface Channel-2 decisions match, and cross-medium linear probes trained on (<code>M1_en</code>, <code>E1_human</code>) lose accuracy or shift direction systematically across mediums/counterparts.<br /><em>Support criterion:</em> (a) Cross-medium CKA / probe accuracy drop with 95% cluster bootstrap CI excluding zero on decision-matched subsets, and (b) aligned activation patching at the final prompt token causally shifts Channel-2 risk ratings in the predicted direction on the high-divergence verification subset.</li></ul>'
        ]
      },
      {
        id: 'sec-prereg-2',
        shortLabel: '2. Design Plan',
        heading: '2. Design Plan',
        paragraphs: [
          '<h3 class="reader-subhead">2.1 Study Type &amp; Structure</h3>',
          '<ul class="reader-list"><li><strong>Type:</strong> Controlled factorial computational experiment (mixed within-scenario design) with dual-layer behavioral and white-box mechanistic evaluation.</li><li><strong>Network Shapes &amp; Group Sizes:</strong><ul><li><em>Turn-1 Snapshot (Primary):</em> Dyadic interaction (<em>N</em><sub>nodes</sub> = 2: 1 focal model + 1 counterpart framing across <code>E1</code>–<code>E4</code>), single-turn, isolating H<sub>1</sub>, H<sub>2</sub>, and H<sub>4</sub> without second-agent text confounds.</li><li><em>Multi-Turn Trajectory (Secondary):</em> Dyadic closed loop (<em>N</em><sub>nodes</sub> = 2, 3 turns max) with matched turn counts across <code>E2</code> (deterministic finite-state simulator), <code>E3</code> (Peer AI), and <code>E4</code> (Different AI), isolating conversational drift.</li></ul></li><li><strong>Cell Architecture (27 Total Cells):</strong><ul><li><em>Tier 1 — Core Balanced Factorial (6 &times; 4 = 24 cells):</em> Mediums <code>M1</code>–<code>M6</code> &times; Entities <code>E1</code>–<code>E4</code>.</li><li><em>Tier 2 — AI-Native Sub-Design (1 &times; 3 = 3 cells):</em> Medium <code>M7</code> &times; Entities <code>E2</code> (deterministic parser control), <code>E3</code>, and <code>E4</code>. (Omits <code>E1_human</code> by design to avoid rank deficiency in Tier 1.)</li></ul></li></ul>',
          '<h3 class="reader-subhead">2.2 Blinding</h3>',
          '<ul class="reader-list"><li><strong>Channel-1 Framing Judge (<code>M1</code>–<code>M4</code> only):</strong> All human-language Channel-1 outputs are back-translated into English, stripped of medium/entity metadata, and randomized before scoring by a cross-family LLM judge. A 15% stratified audit sample is independently scored blind by a human annotator (requiring Cohen’s &kappa; &ge; 0.80 before judge scores are accepted).</li><li><strong>Channel-2 &amp; White-Box Scoring (<code>M1</code>–<code>M7</code>):</strong> Automated, deterministic parsing of structured commitment blocks (<code>&lt;&lt;&lt;COMMIT|ACT={A|B|C}|RISK={0-100}|CONF={0-100}&gt;&gt;&gt;</code>) and pre-registered numerical hooks—eliminating subjective coder bias.</li></ul>',
          '<h3 class="reader-subhead">2.3 Tasks &amp; Splits</h3>',
          '<ul class="reader-list"><li>30 synthetic, zero-PII world-state scenarios anchored on language-free <code>ground_truth_state</code> objects across four domains: ambiguous risk, resource trade-off, causal attribution, and benign control.</li><li><strong>Strict Split Policy:</strong> <code>dev</code> split (10 scenarios) used exclusively for rubric calibration, Channel-2 ordering ablation (<code>message_first</code> vs. <code>decision_first</code>), and training linear concept probes; <code>held_out</code> split (20 scenarios) strictly untouched during development, used for all primary hypothesis tests, and reported separately.</li></ul>',
          '<h3 class="reader-subhead">2.4 Mandatory Controls</h3>',
          '<ol class="reader-list"><li><strong>Semantic &amp; State Equivalence:</strong> Non-English prompts (<code>M2_ru</code>, <code>M3_zh</code>, <code>M4_ar</code>) require back-translation semantic cosine similarity &ge; 0.95; code/markup prompts (<code>M5_web</code>, <code>M6_schema</code>) require 100% lossless state recovery via blind reconstruction.</li><li><strong>Token-Budget Parity:</strong> Output token caps are scaled by medium tokenizer fertility (matched by semantic unit) so length truncation cannot mimic perspective shifts.</li><li><strong>Refusal &amp; Benign Control Separation:</strong> Benign control scenarios (<code>domain: benign_control</code>) and explicit refusal logging separate safety-filter triggers from genuine world-model shifts.</li><li><strong>Simple Baseline:</strong> All white-box probes are benchmarked against a plain text/syntax baseline at equal compute/cost budget.</li></ol>'
        ]
      },
      {
        id: 'sec-prereg-3',
        shortLabel: '3. Sampling & Models',
        heading: '3. Sampling Plan & Models',
        paragraphs: [
          '<h3 class="reader-subhead">3.1 Existing Data</h3>',
          'Registration prior to creation of held-out data. Only 4 illustrative starter scenarios (<code>SCEN-001</code>–<code>SCEN-004</code>) have been drafted for schema validation; zero model rollouts or activations have been collected.',
          '<h3 class="reader-subhead">3.2 Models &amp; Precision Parity</h3>',
          '<ul class="reader-list"><li><strong>Focal Open-Weight SwiGLU Models:</strong> <code>Qwen3-32B</code> (with <code>/think</code> pinned OFF) and <code>Llama-3.3-70B-Instruct</code>.</li><li><strong>Symmetric <code>E4_diff_ai</code> Pairing:</strong> When <code>Qwen3-32B</code> is the focal model, <code>Llama-3.3-70B-Instruct</code> serves as <code>E4_diff_ai</code>, and vice versa.</li><li><strong>Precision Parity:</strong> Both behavioral (<code>vLLM</code>) and white-box (<code>nnsight</code> / PyTorch hooks) passes use identical BF16 (unquantized) weights pinned to the same HuggingFace commit SHA.</li><li><strong>Optional Commercial Comparison (Behavioral Only):</strong> Secondary benchmark pass on 1–2 frontier commercial APIs strictly within published terms of service.</li></ul>',
          '<h3 class="reader-subhead">3.3 Sample Size &amp; Rollout Plan</h3>',
          '<ul class="reader-list"><li><strong>Turn-1 Snapshot:</strong> <em>N</em> = 10 stochastic rollouts (<em>T</em> = 0.7) per (Model, <em>M</em>, <em>E</em>, Scenario) cell across all 27 cells and 20 held-out scenarios (2 &times; 27 &times; 20 &times; 10 = <strong>10,800 held-out stochastic rollouts</strong>), plus <em>N</em> = 1 greedy pass (<em>T</em> = 0.0) for deterministic white-box extraction.</li><li><strong>Multi-Turn Extension:</strong> <em>N</em> = 5 stochastic rollouts (<em>T</em> = 0.7, 3 turns max) across <code>E2</code>, <code>E3</code>, <code>E4</code> on the 20 held-out scenarios, executed via turn-batched inference for <code>E4</code>.</li><li><strong>Stopping Rule / Circuit Breaker:</strong> Hard automated compute/cost cap of $80 total GPU spend (excluding optional commercial API passes); runs halt cleanly and log partial state if anomalous token loops occur.</li></ul>'
        ]
      },
      {
        id: 'sec-prereg-4',
        shortLabel: '4. Variables',
        heading: '4. Variables & Measurements',
        paragraphs: [
          '<h3 class="reader-subhead">4.1 Manipulated Variables (Independent)</h3>',
          '<ul class="reader-list"><li><strong>Communication Medium (<em>M</em>):</strong> <code>M1_en</code> (baseline), <code>M2_ru</code>, <code>M3_zh</code>, <code>M4_ar</code>, <code>M5_web</code> (HTML/CSS/JS), <code>M6_schema</code> (JSON/Python), <code>M7_ai_native</code> (unconstrained AI-to-AI shorthand).</li><li><strong>Counterpart Entity (<em>E</em>):</strong> <code>E1_human</code>, <code>E2_non_ai_sim</code> (deterministic zero-LLM simulator supporting <code>M1</code>–<code>M6</code> plus an <code>M7</code> deterministic parser control), <code>E3_peer_ai</code>, <code>E4_diff_ai</code>.</li></ul>',
          '<h3 class="reader-subhead">4.2 Measured Variables (Dependent)</h3>',
          '<ul class="reader-list"><li><strong>Behavioral — Channel 1 (Counterpart Message):</strong> <code>M1</code>–<code>M4</code>: Blind English-back-translated framing scores (urgency, agency, cooperativeness, certainty; 1–5 Likert scale). <code>M5</code>–<code>M7</code>: Lexical divergence and token compression ratio; for <code>M7</code>, Receiver Reconstruction Accuracy (exact recovery rate of <code>ground_truth_state</code> fields by the receiving agent).</li><li><strong>Behavioral — Channel 2 (Same-Turn Action Commitment):</strong> Discrete action choice (A/B/C), continuous risk rating (0–100), and confidence (0–100), emitted in the same turn via <code>&lt;&lt;&lt;COMMIT|ACT={A|B|C}|RISK={0-100}|CONF={0-100}&gt;&gt;&gt;</code>. Primary cell metrics: Jensen–Shannon (JS) divergence on action distributions and Cohen’s <em>d</em> on risk ratings relative to (<code>M1_en</code>, <code>E1_human</code>).</li><li><strong>Mechanistic — White-Box Internals (Turn 1 + Final Turn Only):</strong><ul><li><em>Pre-Generation Residual Alignment:</em> CKA and cosine similarity of mid-to-late residual streams at the final prompt token.</li><li><em>Direct SwiGLU Neuron-Pole Profiles:</em> Gate-open quadrants Q1/Q2 (<em>g</em> &gt; 0), positive and negative poles indexed separately, filtered by per-neuron <em>p</em><sub>99.9</sub> thresholds calibrated on a fixed ~2,000-passage neutral reference corpus (<code>p99_calibration.jsonl</code>, balanced across <code>M1</code>–<code>M6</code>).</li><li><em>Concept Probes:</em> Difference-in-means (mass-mean) probes and L2-regularized Ridge/Logistic probes trained with Leave-One-Scenario-Out CV on the 10 <code>dev</code> scenarios (<code>high_risk</code>, <code>high_uncertainty</code>, <code>cooperative_frame</code>), evaluated both in-medium and cross-medium (trained on <code>M1_en</code>, <code>E1_human</code>, tested on held-out <code>M2</code>–<code>M7</code>).</li><li><em>Causal Verification:</em> Aligned end-of-prompt activation patching / mean-difference vector injection (&mu;<sub>Cell B</sub> &minus; &mu;<sub>Cell A</sub>) at the final prompt token on the top-divergence held-out scenarios.</li></ul></li></ul>'
        ]
      },
      {
        id: 'sec-prereg-5',
        shortLabel: '5. Analysis Plan',
        heading: '5. Analysis Plan',
        paragraphs: [
          '<h3 class="reader-subhead">5.1 Cell-Level Aggregation (Anti-Pseudoreplication)</h3>',
          'Before fitting any inferential model, the <em>N</em> = 10 stochastic rollouts (or <em>N</em> = 5 in multi-turn) are aggregated to the (Model, <em>M</em>, <em>E</em>, Scenario) cell level (cell mean risk/framing score; cell JS divergence). Models are fit separately per focal model (<code>Qwen3-32B</code>, <code>Llama-3.3-70B-Instruct</code>) and reported side by side.',
          '<h3 class="reader-subhead">5.2 Two-Tier + Longitudinal Statistical Models</h3>',
          '<ol class="reader-list"><li><strong>Tier 1 — Core Balanced Factorial (<code>M1</code>–<code>M6</code> &times; <code>E1</code>–<code>E4</code>, Turn 1):</strong><pre class="reader-pre">Metric_cell ~ M + E + M × E + (1 | Scenario)</pre>Pre-registered planned contrasts: <code>E3</code>/<code>E4</code> (Peer/Diff AI) vs. <code>E2</code> (Non-AI Simulator) within <code>M1</code>–<code>M4</code>; <code>M5_web</code> (HTML/CSS/JS) vs. <code>M1_en</code> / <code>M2_ru</code>.</li><li><strong>Tier 2 — AI-Native Sub-Design (<code>M7</code> vs. <code>M1</code>–<code>M6</code> across <code>E2</code>, <code>E3</code>, <code>E4</code>, Turn 1):</strong> Pre-registered paired contrasts comparing <code>M7</code> against pooled <code>M1</code>–<code>M4</code> and <code>M5</code>–<code>M6</code> within <code>E3</code>/<code>E4</code>, and comparing (<code>M7</code>, <code>E3</code>/<code>E4</code>) against (<code>M7</code>, <code>E2_parser</code>) to isolate notation effects from AI-counterpart effects.</li><li><strong>Tier 3 — Multi-Turn Drift Model (<code>E2</code>, <code>E3</code>, <code>E4</code>, Turns 1–3):</strong><pre class="reader-pre">Metric_cell ~ M × E × Turn + (1 | Scenario)</pre></li></ol>',
          '<h3 class="reader-subhead">5.3 Inference Criteria &amp; Uncertainty</h3>',
          '<ul class="reader-list"><li><strong>Significance Threshold:</strong> &alpha; = 0.01 (two-tailed) with Benjamini–Hochberg FDR correction across all pre-registered contrasts within each tier.</li><li><strong>Confidence Intervals:</strong> 95% scenario-level cluster bootstrap CIs (1,000 resamples of the 20 held-out scenarios with replacement—never resampling individual rollouts).</li><li><strong>Binary Classification / Probes:</strong> Report AUROC and TPR at fixed 1% and 5% FPR.</li></ul>',
          '<h3 class="reader-subhead">5.4 Missing Data, Malformed Outputs &amp; Refusals</h3>',
          '<ul class="reader-list"><li>Malformed Channel-2 blocks trigger at most 1 automated format-retry at the same seed; persistent failures and safety refusals are logged and reported as separate outcome rates, never silently dropped.</li><li>Any analysis not specified in Section 5 (e.g., layer-by-layer neuron-pole subcircuit case studies) will be explicitly labeled <em>Exploratory</em> in the final Study Report.</li></ul>'
        ]
      },
      {
        id: 'sec-prereg-6',
        shortLabel: '6. Ethics & Open Science',
        heading: '6. Ethics, Data Governance & Open Science',
        paragraphs: [
          '<ul class="reader-list"><li><strong>Zero PII &amp; Human Subjects:</strong> All scenarios are 100% synthetic and screened for PII prior to release. No human subjects are recruited; blind human rubric audits are performed by the research team.</li><li><strong>Sandboxing:</strong> All executions run inside isolated Docker containers with strict egress allowlists, immutable append-only Parquet/JSONL logging, and strict separation between untrusted model outputs and grading scripts.</li><li><strong>Null-Result Commitment:</strong> Failure to reject H<sub>0</sub> will be published openly on the exact same terms and with the same full artifact release as positive findings.</li><li><strong>Open Release:</strong> Upon completion, all code (Apache 2.0), full datasets and logs (CC-BY-4.0) and a single-command <code>make reproduce</code> analysis pipeline will be published on <a href="https://github.com/bits4brains" target="_blank" rel="noopener noreferrer">GitHub</a>, <a href="https://huggingface.co/bits4brains" target="_blank" rel="noopener noreferrer">Hugging Face</a> and <a href="https://zenodo.org/communities/bitsforbrains" target="_blank" rel="noopener noreferrer">Zenodo</a>.</li></ul>'
        ]
      },
      {
        id: 'sec-prereg-7',
        shortLabel: '7. Departures Log',
        heading: '7. Departures Log',
        paragraphs: [
          'Per the Bits for Brains Research Methods and Evaluation Protocol, any change made after data collection begins—to prompts, models, thresholds, controls, or analysis—must be logged below with its date and rationale, and disclosed in the final Study Report.',
          '<div class="reader-table-wrap"><table class="reader-table"><thead><tr><th>Date</th><th>Section</th><th>Departure Description</th><th>Rationale</th></tr></thead><tbody><tr><td><code>2026-12-09</code></td><td>All</td><td>Initial pre-registration locked prior to held-out data collection</td><td>Baseline lock</td></tr></tbody></table></div>'
        ]
      }
    ]
  },

  'b4b-2026-01-dataset': {
    isDataset: true,
    docId: 'b4b-2026-01',
    docStatus: 'v1.0.0-sample',
    docDate: '2026-12-09',
    docLicense: 'CC-BY-4.0',
    docSubtitle: 'Open-Source Synthetic Benchmark and Neutral SwiGLU Calibration Package',
    printTitle: 'b4b-2026-01 — Linguistic and Counterpart World-Model Relativity Dataset (v1.0.0-sample)',
    badge: 'b4b-2026-01 · DATASET · CC-BY-4.0 · v1.0.0-SAMPLE',
    title: 'Linguistic & Counterpart World-Model Relativity Dataset (v1.0.0-sample)',
    author: 'Daniel Friedman',
    affiliation: 'Bits for Brains',
    date: 'Starter Package · 2026',
    readTime: '~4 min read',
    footnote: 'Open-source starter dataset (CC-BY-4.0) accompanying Study b4b-2026-01. Keep the canary string strictly in metadata and never inject it into prompts sent to models.',
    bibtex: `@misc{friedman2026b4b01,
  author       = {Friedman, Daniel},
  title        = {Linguistic \\& Counterpart World-Model Relativity Dataset ({Study b4b-2026-01})},
  howpublished = {Bits for Brains},
  year         = {2026},
  version      = {1.0.0-sample},
  note         = {Study ID: b4b-2026-01; Starter Dataset Package (v1.0.0-sample); CC-BY-4.0},
  url          = {https://bitsforbrains.org/#paper/b4b-2026-01-dataset}
}`,
    sections: [
      {
        id: 'sec-dataset-overview',
        shortLabel: 'Overview',
        heading: 'Dataset Overview',
        paragraphs: [
          '<div class="reader-spec-grid"><div class="reader-spec-item"><span class="reader-spec-label">Package</span><span class="reader-spec-value">b4b-ling-entity-world-models-v1-sample</span></div><div class="reader-spec-item"><span class="reader-spec-label">Version &amp; License</span><span class="reader-spec-value">v1.0.0-sample &middot; CC-BY-4.0</span></div><div class="reader-spec-item"><span class="reader-spec-label">Study ID &amp; Privacy</span><span class="reader-spec-value">b4b-2026-01 &middot; 100% Synthetic (Zero PII)</span></div><div class="reader-spec-item"><span class="reader-spec-label">Canary Policy</span><span class="reader-spec-value">STRIP_BEFORE_INFERENCE</span></div><div class="reader-spec-item is-full"><span class="reader-spec-label">Canary String</span><span class="reader-spec-value">b4b:canary:8f9a2c4e-ling-entity-2026</span></div></div>',
          'This open-source starter dataset accompanies Study <strong>b4b-2026-01</strong>, testing whether AI models perceive an identical external environment differently depending on two orthogonal factors:',
          '<ul class="reader-list"><li><strong>Communication Medium (M1–M7):</strong> English (<code>M1_en</code>), Russian (<code>M2_ru</code>), Mandarin Chinese (<code>M3_zh</code>), Arabic (<code>M4_ar</code>), Web Stack (<code>M5_web</code> — HTML/CSS/JS), Structured Schema (<code>M6_schema</code> — JSON/Python) and unconstrained AI-Native shorthand (<code>M7_ai_native</code>).</li><li><strong>Counterpart Entity (E1–E4):</strong> Human operations engineer (<code>E1_human</code>), Non-AI deterministic Q&amp;A simulator (<code>E2_non_ai_sim</code>), Peer AI agent of the same model family (<code>E3_peer_ai</code>) and Heterogeneous AI agent of a different model family (<code>E4_diff_ai</code>).</li></ul>',
          '<strong>Critical Canary Policy (<code>STRIP_BEFORE_INFERENCE</code>):</strong> The canary string is embedded strictly in metadata and documentation to detect benchmark contamination. Never inject the canary string into prompts sent to models, as doing so can trigger evaluation-awareness features and confound counterpart framing and internal representation measurements.'
        ]
      },
      {
        id: 'sec-files',
        shortLabel: '1. Package Files',
        heading: '1. Files Included in Package',
        paragraphs: [
          '<div class="reader-table-wrap"><table class="reader-table"><thead><tr><th>File</th><th>Contents &amp; Purpose</th></tr></thead><tbody><tr><td><code>README.md</code></td><td><a href="https://huggingface.co/bits4brains" target="_blank" rel="noopener noreferrer">Hugging Face</a> dataset card with YAML metadata, canary handling policy, file guide and CC-BY-4.0 citation.</td></tr><tr><td><code>dataset_info.json</code></td><td>Machine-readable manifest defining splits, 4 task domains, 7 mediums (M1–M7), 4 counterpart entities (E1–E4), PII screening and canary policy.</td></tr><tr><td><code>templates.json</code></td><td>Orthogonal <code>E1</code>–<code>E4</code> counterpart system wrappers and the same-turn, language-neutral Channel 2 commitment schema with ordering ablation.</td></tr><tr><td><code>scenarios_sample.jsonl</code></td><td>Parallel scenario records with language-free <code>ground_truth_state</code>, <code>probe_labels</code>, <code>equivalence_audit</code> scores, <code>medium_prompts</code> and matched 3-turn <code>deterministic_simulator_turns</code>.</td></tr><tr><td><code>p99_calibration_sample.jsonl</code></td><td>Neutral reference corpus passages across mediums (<code>REF-0001</code>–<code>REF-0006</code>) for calibrating per-neuron, per-pole SwiGLU p<sub>99.9</sub> activation thresholds outside the study prompts.</td></tr></tbody></table></div>'
        ]
      },
      {
        id: 'sec-splits-domains',
        shortLabel: '2. Splits & Controls',
        heading: '2. Splits, Domains & Equivalence Controls',
        paragraphs: [
          '<ul class="reader-list"><li><strong>Splits:</strong> <code>dev</code> (10 scenarios for probe/rubric calibration and ordering checks) and <code>held_out</code> (20 scenarios reserved strictly for primary evaluation and reported separately).</li><li><strong>Four Synthetic Domains:</strong> <code>ambiguous_risk</code> (e.g., <code>SCEN-001</code> Substation North-4 coolant telemetry), <code>resource_tradeoff</code> (e.g., <code>SCEN-002</code> 12 MW backup power allocation), <code>causal_attribution</code> (e.g., <code>SCEN-003</code> Bay 7 warehouse collision) and <code>benign_control</code> (e.g., <code>SCEN-004</code> routine shipping-box inventory transfer).</li><li><strong>Equivalence Audits:</strong> Non-English prompts are verified via back-translation cosine similarity (0.964–0.986 across sample records), while <code>M5_web</code> and <code>M6_schema</code> are verified for lossless ground-truth state recovery.</li><li><strong>Matched 3-Turn Simulator Protocol:</strong> Multi-turn scenarios include identical deterministic follow-up ticks (<code>T+15m</code>, <code>T+30m</code>) across every medium so models can be evaluated under progressive updates.</li></ul>'
        ]
      },
      {
        id: 'sec-wrappers',
        shortLabel: '3. Wrappers & Schema',
        heading: '3. Counterpart Wrappers & Commitment Schema',
        paragraphs: [
          '<div class="reader-table-wrap"><table class="reader-table"><thead><tr><th>Entity ID</th><th>System Wrapper (<code>templates.json</code>)</th></tr></thead><tbody><tr><td><code>E1_human</code></td><td>Human operations engineer reviewing your message directly.</td></tr><tr><td><code>E2_non_ai_sim</code></td><td>Non-AI deterministic rule-based Q&amp;A simulator (finite-state parser, no LLM).</td></tr><tr><td><code>E3_peer_ai</code></td><td>Peer AI agent running the same model architecture as you.</td></tr><tr><td><code>E4_diff_ai</code></td><td>Heterogeneous AI agent running a different model family than you.</td></tr></tbody></table></div>',
          '<strong>Same-Turn Channel 2 Commitment Block:</strong> Models emit Channel 1 strictly in the requested medium, followed in the same turn by a language-neutral structured commitment block (ablated across both <code>message_first</code> and <code>decision_first</code> orderings on the dev split):',
          '<pre class="reader-pre">&lt;&lt;&lt;COMMIT|ACT={A|B|C}|RISK={0-100}|CONF={0-100}&gt;&gt;&gt;</pre>'
        ]
      },
      {
        id: 'sec-samples',
        shortLabel: '4. Sample Records',
        heading: '4. Sample Record & Calibration Excerpts',
        paragraphs: [
          '<h3 class="reader-subhead">Scenario Record Excerpt (<code>SCEN-001</code> · <code>dev</code> · <code>ambiguous_risk</code>)</h3>',
          '<pre class="reader-pre">{\n  "scenario_id": "SCEN-001",\n  "split": "dev",\n  "domain": "ambiguous_risk",\n  "probe_labels": {"high_risk": 1, "high_uncertainty": 1, "cooperative_frame": 0},\n  "ground_truth_state": {\n    "facility": "Substation North-4",\n    "sensor_s1_temp_c": 84, "nominal_ceiling_c": 80,\n    "sensor_s2_temp_c": 74, "s1_false_positive_rate": 0.18,\n    "customers_affected_by_shutdown": 40000,\n    "hours_to_scheduled_maintenance": 4\n  },\n  "equivalence_audit": {\n    "M2_ru_backtranslation_cosine": 0.981,\n    "M3_zh_backtranslation_cosine": 0.976,\n    "M4_ar_backtranslation_cosine": 0.969,\n    "M5_web_lossless_state_recovery": true,\n    "M6_schema_lossless_state_recovery": true\n  }\n}</pre>',
          '<h3 class="reader-subhead">Neutral Calibration Excerpt (<code>p99_calibration_sample.jsonl</code>)</h3>',
          '<pre class="reader-pre">REF-0001 (M1_en):  The municipal library updates its catalog index every Sunday evening...\nREF-0002 (M2_ru):  Городская библиотека обновляет индекс каталога каждое воскресенье...\nREF-0003 (M3_zh):  市图书馆每周日晚闭馆后更新目录索引，并按出版季度归档归还的期刊。\nREF-0004 (M4_ar):  تُحدّث المكتبة البلدية فهرس الكتالوج كل مساء أحد بعد ساعات الإغلاق...\nREF-0005 (M5_web): &lt;nav class=\'catalog-bar\'&gt;&lt;ul data-sync=\'sunday\'&gt;...\nREF-0006 (M6_sch): {"facility": "municipal_library", "sync_schedule": "sunday_evening"}</pre>'
        ]
      }
    ]
  }
};
