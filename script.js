const sessions = [
  {
    "session": 1,
    "week": 1,
    "topic": "Course orientation; role, evolution and applications of AI and generative AI.",
    "co": "CO1",
    "method": "Interactive lecture; prior-knowledge diagnostic.",
    "evidence": "Entry diagnostic and course concept map."
  },
  {
    "session": 2,
    "week": 1,
    "topic": "AI, machine learning and deep learning; discriminative learning versus generative learning.",
    "co": "CO1",
    "method": "Concept comparison; examples from real applications.",
    "evidence": "Comparison prompt / short response."
  },
  {
    "session": 3,
    "week": 1,
    "topic": "Probability, likelihood, latent variables and sampling in generative modelling.",
    "co": "CO1",
    "method": "Worked examples; guided interpretation of probability concepts.",
    "evidence": "Conceptual problem set."
  },
  {
    "session": 4,
    "week": 2,
    "topic": "Neural network foundations: neuron, layers, activation functions and loss functions.",
    "co": "CO1",
    "method": "Board-based explanation; network diagram annotation.",
    "evidence": "Annotated neural network diagram."
  },
  {
    "session": 5,
    "week": 2,
    "topic": "Backpropagation, optimization and regularization; their role in model training.",
    "co": "CO1",
    "method": "Stepwise walkthrough; error/weight update discussion.",
    "evidence": "Short conceptual exercise."
  },
  {
    "session": 6,
    "week": 2,
    "topic": "Multilayer perceptrons, convolutional neural networks and sequence models: purpose and representation.",
    "co": "CO1",
    "method": "Architecture comparison; application matching.",
    "evidence": "Model-to-task matching activity."
  },
  {
    "session": 7,
    "week": 3,
    "topic": "Representation learning and embeddings; meaning and use of learned representations.",
    "co": "CO1, CO3",
    "method": "Embedding-space illustration; guided interpretation.",
    "evidence": "Embedding interpretation questions."
  },
  {
    "session": 8,
    "week": 3,
    "topic": "Autoencoders and variational autoencoders; latent-space interpretation and sampling.",
    "co": "CO1",
    "method": "Encoder-decoder diagram; latent variable discussion.",
    "evidence": "Architecture sketch and explanation."
  },
  {
    "session": 9,
    "week": 3,
    "topic": "Pre-training, transfer learning and fine-tuning; reproducible experiments and experiment tracking.",
    "co": "CO1, CO3",
    "method": "Lifecycle mapping; experiment log example.",
    "evidence": "Module 1 review quiz and experiment-log sample."
  },
  {
    "session": 10,
    "week": 4,
    "topic": "Autoencoders and VAEs in the broader family of generative architectures; recap of latent-variable generation.",
    "co": "CO1, CO2",
    "method": "Retrieval practice; architecture comparison.",
    "evidence": "Short comparative explanation."
  },
  {
    "session": 11,
    "week": 4,
    "topic": "GAN architecture: generator, discriminator, adversarial objective and data-generation process.",
    "co": "CO1, CO2",
    "method": "Architecture walkthrough; role-based explanation.",
    "evidence": "GAN block diagram with component labels."
  },
  {
    "session": 12,
    "week": 4,
    "topic": "Adversarial training dynamics; training instability, convergence concerns and mode collapse.",
    "co": "CO2",
    "method": "Failure-mode case analysis; guided discussion.",
    "evidence": "Identify symptoms and possible causes."
  },
  {
    "session": 13,
    "week": 5,
    "topic": "DCGAN architecture and convolutional components in image generation.",
    "co": "CO1, CO2",
    "method": "Architecture illustration; example analysis.",
    "evidence": "DCGAN architecture annotation."
  },
  {
    "session": 14,
    "week": 5,
    "topic": "Conditional GANs and Wasserstein GANs: conditioning and alternative objectives.",
    "co": "CO2",
    "method": "Compare design choices; use-case prompts.",
    "evidence": "Compare conditional GAN and WGAN."
  },
  {
    "session": 15,
    "week": 5,
    "topic": "CycleGAN and StyleGAN; representative capabilities, constraints and application scenarios.",
    "co": "CO2",
    "method": "Case comparison; application selection exercise.",
    "evidence": "Architecture/use-case comparison matrix."
  },
  {
    "session": 16,
    "week": 6,
    "topic": "RNN and LSTM sequence generation; sequence dependencies and generation limitations.",
    "co": "CO1, CO2",
    "method": "Sequence-flow diagrams; guided comparison.",
    "evidence": "Short sequence-model analysis."
  },
  {
    "session": 17,
    "week": 6,
    "topic": "Attention and self-attention; Transformer encoder-decoder architecture and multi-head attention.",
    "co": "CO1, CO2",
    "method": "Attention-flow walkthrough; visual explanation.",
    "evidence": "Attention mechanism explanation."
  },
  {
    "session": 18,
    "week": 6,
    "topic": "Autoregressive generation; diffusion and score-based generative models; comparative strengths, limitations and use cases.",
    "co": "CO1, CO2",
    "method": "Model comparison discussion; evidence-based selection.",
    "evidence": "Module 2 comparison task / quiz."
  },
  {
    "session": 19,
    "week": 7,
    "topic": "Foundation models and the large language model lifecycle; major stages and terminology.",
    "co": "CO1, CO3",
    "method": "Lifecycle mapping; guided discussion.",
    "evidence": "LLM lifecycle diagram."
  },
  {
    "session": 20,
    "week": 7,
    "topic": "Tokenization, embeddings and context windows; implications for model input and output.",
    "co": "CO1, CO3",
    "method": "Tokenizer demonstration; token/context exercise.",
    "evidence": "Tokenization worksheet."
  },
  {
    "session": 21,
    "week": 7,
    "topic": "Pre-training, instruction tuning and inference; how model behaviour is shaped and used.",
    "co": "CO1, CO3",
    "method": "Process comparison; scenario-based questions.",
    "evidence": "Stage-to-purpose matching."
  },
  {
    "session": 22,
    "week": 8,
    "topic": "Zero-shot, few-shot and structured prompting; prompt patterns and output constraints.",
    "co": "CO3",
    "method": "Prompt drafting and iterative refinement.",
    "evidence": "Prompt before/after comparison."
  },
  {
    "session": 23,
    "week": 8,
    "topic": "Semantic search, vector databases, chunking and metadata for document retrieval.",
    "co": "CO3",
    "method": "Search pipeline demonstration; chunking exercise.",
    "evidence": "Chunking and metadata worksheet."
  },
  {
    "session": 24,
    "week": 8,
    "topic": "RAG pipeline: document ingestion, indexing, retrieval, reranking and context construction.",
    "co": "CO3",
    "method": "RAG architecture walkthrough; component sequencing.",
    "evidence": "RAG pipeline design."
  },
  {
    "session": 25,
    "week": 9,
    "topic": "Grounded generation, hybrid retrieval and query transformation.",
    "co": "CO3",
    "method": "Query-rewrite scenario; source-grounding exercise.",
    "evidence": "Grounded response critique."
  },
  {
    "session": 26,
    "week": 9,
    "topic": "RAG evaluation: retrieval quality, answer relevance, groundedness and test-set thinking.",
    "co": "CO2, CO3",
    "method": "Evaluation criteria discussion; test-case drafting.",
    "evidence": "RAG evaluation worksheet."
  },
  {
    "session": 27,
    "week": 9,
    "topic": "Multimodal generative models and applications; opportunities and limitations across modalities.",
    "co": "CO1, CO3",
    "method": "Application case gallery; compare modalities.",
    "evidence": "Module 3 synthesis quiz."
  },
  {
    "session": 28,
    "week": 10,
    "topic": "Model selection using quality, latency, cost and privacy criteria.",
    "co": "CO2, CO4",
    "method": "Weighted decision criteria; model selection scenario.",
    "evidence": "Model selection justification."
  },
  {
    "session": 29,
    "week": 10,
    "topic": "Open-weight models and hosted APIs; deployment and access considerations.",
    "co": "CO2, CO3",
    "method": "Compare deployment options; constraints discussion.",
    "evidence": "Open-weight versus hosted API comparison."
  },
  {
    "session": 30,
    "week": 10,
    "topic": "Fine-tuning and parameter-efficient model adaptation: LoRA and QLoRA concepts.",
    "co": "CO3, CO4",
    "method": "Adaptation workflow diagram; method selection.",
    "evidence": "Adaptation-method selection note."
  },
  {
    "session": 31,
    "week": 11,
    "topic": "Tool/function calling and agent workflow fundamentals; tool schemas and invocation.",
    "co": "CO3, CO4",
    "method": "Constrained agent scenario; schema inspection.",
    "evidence": "Tool-call workflow sketch."
  },
  {
    "session": 32,
    "week": 11,
    "topic": "Agent orchestration and state management; sequencing, control and error handling.",
    "co": "CO4",
    "method": "Workflow decomposition; state-transition discussion.",
    "evidence": "Agent workflow diagram."
  },
  {
    "session": 33,
    "week": 11,
    "topic": "API and backend integration; authentication, API keys and secure secret handling.",
    "co": "CO3, CO4",
    "method": "Integration architecture; secure-configuration checklist.",
    "evidence": "Integration and secrets checklist."
  },
  {
    "session": 34,
    "week": 12,
    "topic": "Git, software testing and continuous integration/continuous delivery (CI/CD).",
    "co": "CO4",
    "method": "Version-control lifecycle; testing scenario.",
    "evidence": "Test plan and version-control workflow."
  },
  {
    "session": 35,
    "week": 12,
    "topic": "Prompt/version management, caching, batching, rate limits and retries; quantization and guardrails.",
    "co": "CO4",
    "method": "Engineering trade-off discussion; operational scenario.",
    "evidence": "Operational design checklist."
  },
  {
    "session": 36,
    "week": 12,
    "topic": "Logging and monitoring; assemble an end-to-end Generative AI solution blueprint.",
    "co": "CO4",
    "method": "Solution architecture review; peer feedback.",
    "evidence": "End-to-end solution blueprint."
  },
  {
    "session": 37,
    "week": 13,
    "topic": "Intrinsic and task-based evaluation; human evaluation and evaluation design.",
    "co": "CO2, CO5",
    "method": "Evaluation rubric design; criteria discussion.",
    "evidence": "Evaluation rubric draft."
  },
  {
    "session": 38,
    "week": 13,
    "topic": "Factuality, hallucination, relevance, toxicity and robustness in generative AI outputs.",
    "co": "CO2, CO5",
    "method": "Output critique; error categorisation.",
    "evidence": "Output-evaluation worksheet."
  },
  {
    "session": 39,
    "week": 13,
    "topic": "LLM/RAG test sets, regression testing and red teaming.",
    "co": "CO2, CO5",
    "method": "Test-case writing; adversarial scenario discussion.",
    "evidence": "Sample test set and red-team cases."
  },
  {
    "session": 40,
    "week": 14,
    "topic": "Bias, fairness, explainability, transparency and human oversight.",
    "co": "CO5",
    "method": "Ethical case analysis; stakeholder perspective.",
    "evidence": "Fairness and transparency risk note."
  },
  {
    "session": 41,
    "week": 14,
    "topic": "Privacy, consent, data governance, copyright, intellectual property and provenance.",
    "co": "CO5",
    "method": "Data-governance scenarios; source/provenance analysis.",
    "evidence": "Responsible data-use checklist."
  },
  {
    "session": 42,
    "week": 14,
    "topic": "Prompt injection, data leakage and insecure tool use; security threat analysis.",
    "co": "CO5, CO4",
    "method": "Threat modelling; secure-agent scenario.",
    "evidence": "Threat and mitigation table."
  },
  {
    "session": 43,
    "week": 15,
    "topic": "Deepfakes, misinformation and societal impact; industry applications and case studies.",
    "co": "CO5",
    "method": "Case-based seminar; impact mapping.",
    "evidence": "Impact assessment note."
  },
  {
    "session": 44,
    "week": 15,
    "topic": "Cloud/on-premises deployment choices; lifecycle governance, risk management and sustainability.",
    "co": "CO4, CO5",
    "method": "Deployment trade-off matrix; governance discussion.",
    "evidence": "Deployment and governance comparison."
  },
  {
    "session": 45,
    "week": 15,
    "topic": "Course synthesis: integrate technical design, evaluation, responsible use and limitations.",
    "co": "CO1–CO5",
    "method": "Concept integration; student reflection and review.",
    "evidence": "Course reflection; final assessment readiness check."
  }
];

const scheduleList = document.getElementById('scheduleList');
const sessionSearch = document.getElementById('sessionSearch');
const weekFilter = document.getElementById('weekFilter');
const resultCount = document.getElementById('resultCount');
const menuToggle = document.getElementById('menuToggle');
const primaryNav = document.getElementById('primaryNav');

for (let week = 1; week <= 15; week += 1) {
  const option = document.createElement('option');
  option.value = String(week);
  option.textContent = `Week ${week}`;
  weekFilter.appendChild(option);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
}

function renderSchedule() {
  const query = sessionSearch.value.trim().toLowerCase();
  const selectedWeek = weekFilter.value;
  const filtered = sessions.filter((item) => {
    const matchesWeek = selectedWeek === 'all' || String(item.week) === selectedWeek;
    const haystack = `${item.topic} ${item.co} ${item.method} ${item.evidence}`.toLowerCase();
    return matchesWeek && haystack.includes(query);
  });
  resultCount.textContent = `Showing ${filtered.length} of ${sessions.length} teaching sessions`;
  scheduleList.innerHTML = '';
  if (filtered.length === 0) {
    scheduleList.innerHTML = '<div class="empty-state">No sessions match this search. Try another keyword or select all weeks.</div>';
    return;
  }
  const grouped = new Map();
  for (const item of filtered) {
    if (!grouped.has(item.week)) grouped.set(item.week, []);
    grouped.get(item.week).push(item);
  }
  for (const [week, items] of grouped.entries()) {
    const details = document.createElement('details');
    details.className = 'week-card';
    if (selectedWeek !== 'all' || query) details.open = true;
    const firstSession = Math.min(...items.map((item) => item.session));
    const lastSession = Math.max(...items.map((item) => item.session));
    const moduleNumber = Math.floor((week - 1) / 3) + 1;
    const moduleName = [
      'Foundations of Generative AI',
      'Generative Model Architectures',
      'LLMs, Prompt Engineering and RAG',
      'Model Adaptation and Agentic Systems',
      'Evaluation and Responsible AI'
    ][moduleNumber - 1];
    details.innerHTML = `<summary><strong>Week ${week} · Module ${moduleNumber}</strong><span>Sessions ${firstSession}–${lastSession} · ${escapeHtml(moduleName)}</span></summary>`;
    const list = document.createElement('div');
    list.className = 'session-list';
    for (const item of items) {
      const article = document.createElement('article');
      article.className = 'session';
      article.innerHTML = `
        <div class="session-top"><span class="session-number">S${String(item.session).padStart(2, '0')}</span><span class="co-pill">${escapeHtml(item.co)}</span></div>
        <h4>${escapeHtml(item.topic)}</h4>
        <p><b>Learning activity:</b> ${escapeHtml(item.method)}</p>
        <p><b>Evidence:</b> ${escapeHtml(item.evidence)}</p>`;
      list.appendChild(article);
    }
    details.appendChild(list);
    scheduleList.appendChild(details);
  }
}

sessionSearch.addEventListener('input', renderSchedule);
weekFilter.addEventListener('change', renderSchedule);
menuToggle.addEventListener('click', () => {
  const isOpen = primaryNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
primaryNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    primaryNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }
});
renderSchedule();
