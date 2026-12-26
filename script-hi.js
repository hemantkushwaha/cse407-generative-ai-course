const sessions = [
  {
    "session": 1,
    "week": 1,
    "topic": "पाठ्यक्रम परिचय; AI और Generative AI की भूमिका, विकास तथा अनुप्रयोग।",
    "co": "CO1",
    "method": "परिचयात्मक संवादात्मक व्याख्यान; पूर्व-ज्ञान का संक्षिप्त आकलन।",
    "evidence": "प्रारंभिक Diagnostic तथा Course Concept Map।"
  },
  {
    "session": 2,
    "week": 1,
    "topic": "Artificial Intelligence, Machine Learning और Deep Learning; Discriminative Learning तथा Generative Learning में अंतर।",
    "co": "CO1",
    "method": "अवधारणाओं की तुलना; वास्तविक अनुप्रयोगों के उदाहरण।",
    "evidence": "Comparison Prompt या संक्षिप्त लिखित उत्तर।"
  },
  {
    "session": 3,
    "week": 1,
    "topic": "Generative Modelling में Probability, Likelihood, Latent Variables और Sampling।",
    "co": "CO1",
    "method": "हल किए गए उदाहरण; Probability Concepts की निर्देशित व्याख्या।",
    "evidence": "Conceptual Problem Set।"
  },
  {
    "session": 4,
    "week": 2,
    "topic": "Neural Network की आधारभूत संरचना: Neuron, Layers, Activation Functions और Loss Functions।",
    "co": "CO1",
    "method": "बोर्ड पर व्याख्या; Neural Network Diagram का अंकन।",
    "evidence": "चिह्नित Neural Network Diagram।"
  },
  {
    "session": 5,
    "week": 2,
    "topic": "Backpropagation, Optimization और Regularization तथा Model Training में उनकी भूमिका।",
    "co": "CO1",
    "method": "चरण-दर-चरण प्रदर्शन; Error और Weight Update पर चर्चा।",
    "evidence": "संक्षिप्त Conceptual Exercise।"
  },
  {
    "session": 6,
    "week": 2,
    "topic": "Multilayer Perceptrons, Convolutional Neural Networks और Sequence Models: उद्देश्य तथा डेटा का निरूपण।",
    "co": "CO1",
    "method": "Architecture की तुलना; अनुप्रयोग के अनुरूप Model चुनने की गतिविधि।",
    "evidence": "Model-to-task Matching Activity।"
  },
  {
    "session": 7,
    "week": 3,
    "topic": "Representation Learning और Embeddings: सीखे गए निरूपण का अर्थ तथा उपयोग।",
    "co": "CO1, CO3",
    "method": "Embedding Space का उदाहरण; Representation की निर्देशित व्याख्या।",
    "evidence": "Embedding Interpretation Questions।"
  },
  {
    "session": 8,
    "week": 3,
    "topic": "Autoencoders और Variational Autoencoders (VAEs); Latent Space की व्याख्या तथा Sampling।",
    "co": "CO1",
    "method": "Encoder–Decoder Diagram; Latent Variables पर चर्चा।",
    "evidence": "Architecture Sketch और व्याख्या।"
  },
  {
    "session": 9,
    "week": 3,
    "topic": "Pre-training, Transfer Learning और Fine-tuning; Reproducible Experiments तथा Experiment Tracking।",
    "co": "CO1, CO3",
    "method": "Lifecycle Mapping; Experiment Log का उदाहरण।",
    "evidence": "Module 1 Review Quiz तथा Experiment Log का नमूना।"
  },
  {
    "session": 10,
    "week": 4,
    "topic": "Generative Architectures में Autoencoders और VAEs की भूमिका; Latent-variable Generation का पुनरावलोकन।",
    "co": "CO1, CO2",
    "method": "पुनरावृत्ति अभ्यास; Architectures की तुलना।",
    "evidence": "संक्षिप्त तुलनात्मक व्याख्या।"
  },
  {
    "session": 11,
    "week": 4,
    "topic": "GAN Architecture: Generator, Discriminator, Adversarial Objective तथा Data Generation Process।",
    "co": "CO1, CO2",
    "method": "Architecture का चरणबद्ध अध्ययन; प्रत्येक घटक की भूमिका समझाना।",
    "evidence": "GAN Block Diagram, घटकों के नाम सहित।"
  },
  {
    "session": 12,
    "week": 4,
    "topic": "Adversarial Training की प्रक्रिया; Training Instability, Convergence की चुनौतियाँ तथा Mode Collapse।",
    "co": "CO2",
    "method": "Failure-mode Case Analysis; निर्देशित चर्चा।",
    "evidence": "लक्षणों तथा संभावित कारणों की पहचान।"
  },
  {
    "session": 13,
    "week": 5,
    "topic": "DCGAN Architecture और Image Generation में Convolutional Components।",
    "co": "CO1, CO2",
    "method": "Architecture का चित्रात्मक प्रदर्शन; उदाहरणों का विश्लेषण।",
    "evidence": "चिह्नित DCGAN Architecture।"
  },
  {
    "session": 14,
    "week": 5,
    "topic": "Conditional GANs और Wasserstein GANs: Conditioning तथा वैकल्पिक Training Objectives।",
    "co": "CO2",
    "method": "Design Choices की तुलना; Use-case आधारित प्रश्न।",
    "evidence": "Conditional GAN और WGAN की तुलना।"
  },
  {
    "session": 15,
    "week": 5,
    "topic": "CycleGAN और StyleGAN; उनकी क्षमताएँ, सीमाएँ तथा उपयोग के उदाहरण।",
    "co": "CO2",
    "method": "Case Comparison; उपयुक्त Application चुनने का अभ्यास।",
    "evidence": "Architecture तथा Use-case Comparison Matrix।"
  },
  {
    "session": 16,
    "week": 6,
    "topic": "RNN और LSTM द्वारा Sequence Generation; Sequence Dependencies तथा Generation की सीमाएँ।",
    "co": "CO1, CO2",
    "method": "Sequence-flow Diagram; RNN और LSTM की निर्देशित तुलना।",
    "evidence": "Sequence Model का संक्षिप्त विश्लेषण।"
  },
  {
    "session": 17,
    "week": 6,
    "topic": "Attention और Self-attention; Transformer Encoder–Decoder Architecture तथा Multi-head Attention।",
    "co": "CO1, CO2",
    "method": "Attention Flow का चरणबद्ध प्रदर्शन; दृश्य व्याख्या।",
    "evidence": "Attention Mechanism की व्याख्या।"
  },
  {
    "session": 18,
    "week": 6,
    "topic": "Autoregressive Generation; Diffusion और Score-based Generative Models; उनकी विशेषताओं, सीमाओं तथा उपयोगों की तुलना।",
    "co": "CO1, CO2",
    "method": "Model Comparison; साक्ष्य-आधारित चयन पर चर्चा।",
    "evidence": "Module 2 Comparison Task या Quiz।"
  },
  {
    "session": 19,
    "week": 7,
    "topic": "Foundation Models और Large Language Model (LLM) Lifecycle; प्रमुख चरण तथा पारिभाषिक शब्दावली।",
    "co": "CO1, CO3",
    "method": "Lifecycle Mapping; निर्देशित चर्चा।",
    "evidence": "LLM Lifecycle Diagram।"
  },
  {
    "session": 20,
    "week": 7,
    "topic": "Tokenization, Embeddings और Context Windows; Model Input तथा Output पर उनका प्रभाव।",
    "co": "CO1, CO3",
    "method": "Tokenizer Demonstration; Token और Context Window अभ्यास।",
    "evidence": "Tokenization Worksheet।"
  },
  {
    "session": 21,
    "week": 7,
    "topic": "Pre-training, Instruction Tuning और Inference; Model Behaviour का निर्माण तथा उपयोग।",
    "co": "CO1, CO3",
    "method": "Processes की तुलना; Scenario-based प्रश्न।",
    "evidence": "Stage-to-purpose Matching।"
  },
  {
    "session": 22,
    "week": 8,
    "topic": "Zero-shot, Few-shot और Structured Prompting; Prompt Patterns तथा Output Constraints।",
    "co": "CO3",
    "method": "Prompt लिखना और चरणबद्ध सुधार करना।",
    "evidence": "Prompt के पहले और संशोधित संस्करण की तुलना।"
  },
  {
    "session": 23,
    "week": 8,
    "topic": "Document Retrieval के लिए Semantic Search, Vector Databases, Chunking और Metadata।",
    "co": "CO3",
    "method": "Search Pipeline का प्रदर्शन; Chunking अभ्यास।",
    "evidence": "Chunking तथा Metadata Worksheet।"
  },
  {
    "session": 24,
    "week": 8,
    "topic": "RAG Pipeline: Document Ingestion, Indexing, Retrieval, Reranking तथा Context Construction।",
    "co": "CO3",
    "method": "RAG Architecture का चरणबद्ध अध्ययन; घटकों का सही क्रम।",
    "evidence": "RAG Pipeline Design।"
  },
  {
    "session": 25,
    "week": 9,
    "topic": "Grounded Generation, Hybrid Retrieval और Query Transformation।",
    "co": "CO3",
    "method": "Query Rewrite Scenario; Source-grounding अभ्यास।",
    "evidence": "Grounded Response की समीक्षा।"
  },
  {
    "session": 26,
    "week": 9,
    "topic": "RAG Evaluation: Retrieval Quality, Answer Relevance, Groundedness तथा Test-set Design।",
    "co": "CO2, CO3",
    "method": "Evaluation Criteria पर चर्चा; Test Cases तैयार करना।",
    "evidence": "RAG Evaluation Worksheet।"
  },
  {
    "session": 27,
    "week": 9,
    "topic": "Multimodal Generative Models और उनके अनुप्रयोग; विभिन्न Modalities में संभावनाएँ तथा सीमाएँ।",
    "co": "CO1, CO3",
    "method": "Application Case Gallery; Modalities की तुलना।",
    "evidence": "Module 3 Synthesis Quiz।"
  },
  {
    "session": 28,
    "week": 10,
    "topic": "Quality, Latency, Cost और Privacy के मानदंडों के आधार पर Model Selection।",
    "co": "CO2, CO4",
    "method": "Weighted Decision Criteria; Model Selection Scenario।",
    "evidence": "Model Selection का औचित्य।"
  },
  {
    "session": 29,
    "week": 10,
    "topic": "Open-weight Models और Hosted APIs; Deployment तथा Access से जुड़े विचार।",
    "co": "CO2, CO3",
    "method": "Deployment विकल्पों की तुलना; Constraints पर चर्चा।",
    "evidence": "Open-weight Model और Hosted API की तुलना।"
  },
  {
    "session": 30,
    "week": 10,
    "topic": "Fine-tuning तथा Parameter-efficient Model Adaptation: LoRA और QLoRA की अवधारणाएँ।",
    "co": "CO3, CO4",
    "method": "Adaptation Workflow Diagram; Method Selection।",
    "evidence": "Adaptation Method Selection Note।"
  },
  {
    "session": 31,
    "week": 11,
    "topic": "Tool/Function Calling तथा Agent Workflow की आधारभूत बातें; Tool Schemas और Invocation।",
    "co": "CO3, CO4",
    "method": "Constrained Agent Scenario; Tool Schema का निरीक्षण।",
    "evidence": "Tool-call Workflow Sketch।"
  },
  {
    "session": 32,
    "week": 11,
    "topic": "Agent Orchestration और State Management; कार्यों का क्रम, नियंत्रण तथा Error Handling।",
    "co": "CO4",
    "method": "Workflow Decomposition; State Transitions पर चर्चा।",
    "evidence": "Agent Workflow Diagram।"
  },
  {
    "session": 33,
    "week": 11,
    "topic": "API और Backend Integration; Authentication, API Keys तथा Secrets का सुरक्षित प्रबंधन।",
    "co": "CO3, CO4",
    "method": "Integration Architecture; Secure Configuration Checklist।",
    "evidence": "Integration तथा Secrets Checklist।"
  },
  {
    "session": 34,
    "week": 12,
    "topic": "Git, Software Testing तथा Continuous Integration/Continuous Delivery (CI/CD)।",
    "co": "CO4",
    "method": "Version Control Lifecycle; Testing Scenario।",
    "evidence": "Test Plan तथा Version-control Workflow।"
  },
  {
    "session": 35,
    "week": 12,
    "topic": "Prompt/Version Management, Caching, Batching, Rate Limits और Retries; Quantization तथा Guardrails।",
    "co": "CO4",
    "method": "Engineering Trade-offs पर चर्चा; Operational Scenario।",
    "evidence": "Operational Design Checklist।"
  },
  {
    "session": 36,
    "week": 12,
    "topic": "Logging और Monitoring; End-to-end Generative AI Solution का Blueprint तैयार करना।",
    "co": "CO4",
    "method": "Design Blueprint अभ्यास; Components को एकीकृत करना।",
    "evidence": "End-to-end Solution Blueprint।"
  },
  {
    "session": 37,
    "week": 13,
    "topic": "Intrinsic तथा Task-based Evaluation; Human Evaluation और Evaluation Design।",
    "co": "CO2, CO5",
    "method": "Evaluation Rubric तैयार करना; Criteria पर चर्चा।",
    "evidence": "Evaluation Rubric का प्रारूप।"
  },
  {
    "session": 38,
    "week": 13,
    "topic": "Generative AI Outputs में Factuality, Hallucination, Relevance, Toxicity तथा Robustness।",
    "co": "CO2, CO5",
    "method": "Model Output की समीक्षा; त्रुटियों का वर्गीकरण।",
    "evidence": "Output Evaluation Worksheet।"
  },
  {
    "session": 39,
    "week": 13,
    "topic": "LLM/RAG Test Sets, Regression Testing और Red Teaming।",
    "co": "CO2, CO5",
    "method": "Test Cases लिखना; Adversarial Scenarios पर चर्चा।",
    "evidence": "Sample Test Set तथा Red-team Cases।"
  },
  {
    "session": 40,
    "week": 14,
    "topic": "Bias, Fairness, Explainability, Transparency तथा Human Oversight।",
    "co": "CO5",
    "method": "Ethical Case Analysis; विभिन्न Stakeholders के दृष्टिकोण।",
    "evidence": "Fairness और Transparency Risk Note।"
  },
  {
    "session": 41,
    "week": 14,
    "topic": "Privacy, Consent, Data Governance, Copyright, Intellectual Property तथा Provenance।",
    "co": "CO5",
    "method": "Data Governance Scenarios; Source तथा Provenance का विश्लेषण।",
    "evidence": "Responsible Data-use Checklist।"
  },
  {
    "session": 42,
    "week": 14,
    "topic": "Prompt Injection, Data Leakage और असुरक्षित Tool Use; Security Threat Analysis।",
    "co": "CO5, CO4",
    "method": "Threat Modelling; Secure-agent Scenario।",
    "evidence": "Threat तथा Mitigation Table।"
  },
  {
    "session": 43,
    "week": 15,
    "topic": "Deepfakes, Misinformation और Societal Impact; Industry Applications तथा Case Studies।",
    "co": "CO5",
    "method": "Case-based Seminar; प्रभावों का Mapping।",
    "evidence": "Impact Assessment Note।"
  },
  {
    "session": 44,
    "week": 15,
    "topic": "Cloud और On-premises Deployment के विकल्प; Lifecycle Governance, Risk Management तथा Sustainability।",
    "co": "CO4, CO5",
    "method": "Deployment Trade-off Matrix; Governance पर चर्चा।",
    "evidence": "Deployment तथा Governance Comparison।"
  },
  {
    "session": 45,
    "week": 15,
    "topic": "पाठ्यक्रम का समेकित पुनरावलोकन: Technical Design, Evaluation, Responsible Use और सीमाओं को एक साथ समझना।",
    "co": "CO1–CO5",
    "method": "अवधारणाओं का एकीकरण; विद्यार्थी Reflection और Review।",
    "evidence": "Course Reflection तथा Final Assessment Readiness Check।"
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
  option.textContent = `सप्ताह ${week}`;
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
  resultCount.textContent = `${sessions.length} में से ${filtered.length} शिक्षण सत्र प्रदर्शित किए जा रहे हैं`;
  scheduleList.innerHTML = '';
  if (filtered.length === 0) {
    scheduleList.innerHTML = '<div class="empty-state">इस खोज से संबंधित कोई सत्र नहीं मिला। दूसरा शब्द खोजें या सभी सप्ताह चुनें।</div>';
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
    const moduleNames = [
      'जनरेटिव AI की आधारभूत अवधारणाएँ',
      'जनरेटिव मॉडल आर्किटेक्चर',
      'LLM, Prompt Engineering और RAG',
      'Model Adaptation और Agentic Systems',
      'Evaluation और Responsible AI'
    ];
    details.innerHTML = `<summary><strong>सप्ताह ${week} · मॉड्यूल ${moduleNumber}</strong><span>सत्र ${firstSession}–${lastSession} · ${escapeHtml(moduleNames[moduleNumber-1])}</span></summary>`;
    const list = document.createElement('div');
    list.className = 'session-list';
    for (const item of items) {
      const article = document.createElement('article');
      article.className = 'session';
      article.innerHTML = `
        <div class="session-top"><span class="session-number">स${String(item.session).padStart(2, '0')}</span><span class="co-pill">${escapeHtml(item.co)}</span></div>
        <h4>${escapeHtml(item.topic)}</h4>
        <p><b>शिक्षण गतिविधि:</b> ${escapeHtml(item.method)}</p>
        <p><b>अधिगम साक्ष्य:</b> ${escapeHtml(item.evidence)}</p>`;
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
  menuToggle.setAttribute('aria-label', isOpen ? 'नेविगेशन बंद करें' : 'नेविगेशन खोलें');
});
primaryNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    primaryNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'नेविगेशन खोलें');
  }
});
renderSchedule();
