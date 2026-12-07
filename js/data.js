/* =====================================================================
   data.js: every piece of content on the site.
   Sources: résumé, IEEE Xplore (doc 11158918), colligence.in, and
   Vijay's own description of his journey.
   ===================================================================== */

/* ===== CONFIG: edit your links here ===== */
const LINKS = {
  email:    "vijayvishweshwar24@gmail.com",
  linkedin: "https://www.linkedin.com/in/vijay-bhat-146859258",
  github:   "https://github.com/TARGOD",
  resume:   "Vijay_Bhat.pdf",
  paper:    "https://ieeexplore.ieee.org/document/11158918",
  doi:      "https://doi.org/10.1109/ICCTDC64446.2025.11158918",
  company:  "https://colligence.in/"
};

/* ===== shared helpers ===== */
const $  = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const hexA = (h,a) => { const n=parseInt(h.slice(1),16); return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`; };
const hexRGB = h => { const n=parseInt(h.slice(1),16); return [n>>16&255,n>>8&255,n&255]; };
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
const PARAMS = new URLSearchParams(location.search);
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ===== latent space: clusters ===== */
const CL = {
  core:      {name:"Vijay",                color:"#f4efe4", c:[0,0]},
  agents:    {name:"Agents",               color:"#ffb454", c:[-310,-210]},
  retrieval: {name:"Retrieval",            color:"#59d0ff", c:[110,-330]},
  models:    {name:"Models",               color:"#b48cff", c:[460,-20]},
  finance:   {name:"Enterprise & Finance", color:"#5fe3a1", c:[-250,280]},
  eng:       {name:"Engineering",          color:"#ff6b8b", c:[200,300]},
  obs:       {name:"Observability",        color:"#cfd6e6", c:[-500,30]},
  voice:     {name:"Voice AI",             color:"#ff8fd8", c:[560,250]}
};

/* ===== latent space: nodes ===== */
const NODES = [];
const addNode = (id,label,cl,kind,kw,detail,extra={}) => NODES.push({id,label,cl,kind,kw,detail,...extra});

addNode("vijay","Vijay Bhat","core","self","vijay bhat ai product engineer about who summary profile overview bangalore",
  "AI Product Engineer at Colligence Research and IEEE-published. Builds LLM-powered applications, agentic systems and enterprise AI on real business systems.",
  {fixed:[0,0], sub:"AI Product Engineer · Bengaluru"});
addNode("svit","Sai Vidya Inst. of Tech.","core","org","sai vidya institute technology svit college education information science student degree class 2025 bengaluru university vtu","",
  {fixed:[185,-150], sub:"B.E. Information Science · July 2025 · CGPA 8.6/10", full:"Sai Vidya Institute of Technology", bullets:[
  "B.E. in Information Science, graduated July 2025 with a CGPA of 8.6/10. Before that: PCMC at MES Chaithanya PU College, Sirsi (82%).",
  "Where it started: Information Science & Engineering, Bengaluru.",
  "Talked to GPT until I built a small language model of my own, then fine-tuned many more.",
  "Final-year research published at IEEE ICCTDC 2025 with my project mates."]});
addNode("colligence","Colligence Research","core","org","colligence research job work current ai engineer product engineer intern experience production enterprise compound ai startup agents orchestration multi agent","",
  {fixed:[-90,-120], sub:"Intern → AI Engineer → AI Product Engineer · Feb 2025 – now", bullets:[
  "Joined Feb 2025 as AI Engineer Intern, converted to full-time AI Engineer, recently promoted to AI Product Engineer.",
  "Enterprise AI applications with Python, LLMs, REST APIs and PostgreSQL that automate business and accounting workflows.",
  "Multi-step agent workflows on Google ADK, LangGraph and LangChain: tool calling, state management and integrations with external business systems.",
  "RAG pipelines: document ingestion, embedding generation, vector retrieval and context assembly for knowledge-grounded responses.",
  "MCP-based integrations that expose enterprise data sources and business operations as tools for LLM-powered applications.",
  "Structured data validation and automated report checking for financial operations; LangSmith tracing and evaluation to debug tool interactions and improve reliability."]});
addNode("codeorigin","Code Origin","core","org","code origin internship intern backend experience web","",
  {fixed:[130,175], sub:"Backend Developer Intern · Nov 2023 – Jan 2024", bullets:[
  "Developed REST API endpoints and integrated relational databases to support backend functionality for web applications.",
  "Implemented server-side business logic, database operations and data handling for application features."]});
addNode("p_paper","IEEE Paper","models","project","ieee paper publication cnn retinal images cardiovascular risk heart deep learning medical imaging research icctdc conference densenet","",
  {fixed:[345,-190], sub:"IEEE · ICCTDC 2025 · Hassan, India", full:"Cardiovascular Risk Prediction System Using Retinal Images", bullets:[
  "CNN-based binary classifier that reads blood-vessel structures and anomalies in retinal images.",
  "Predicts cardiovascular risk non-invasively; integrated into a web GUI for healthcare professionals.",
  "Reported 95% accuracy. Co-authored with Anisha Gazi, Sanjana Gopal Hegde, Vineetha Maiya U and Priya Arundhati."]});
addNode("p_erp","ERP Audit Assistant","finance","project","project erp accounting intelligence audit assistant tally flutter finance mcp llm lora fine tuning","",
  {fixed:[-120,175], sub:"Project · Python · Flutter · PostgreSQL · Tally XML · MCP · LLMs · PEFT/LoRA", full:"AI-Powered ERP Accounting Intelligence & Audit Assistant", bullets:[
  "Python integration layer connecting Tally ERP to AI applications through MCP tools: structured financial data retrieval and supported accounting operations.",
  "Report extraction and validation for Trial Balance, Profit & Loss, Balance Sheet and Ledger reports, supporting accounting and audit work.",
  "Pretrained language models adapted with PEFT/LoRA fine-tuning for domain tasks, with model inference integrated into the workflows.",
  "Flutter app for ledger management, accounting workflows, financial reporting and AI-assisted business queries."]});
addNode("p_voice","Voice Interview Agent","voice","project","project real time ai voice interview assessment agent speech candidate resume job description webrtc websocket hiring recruiter in progress","",
  {fixed:[330,130], sub:"Project · in progress · Python · FastAPI · LangGraph · WebRTC · WebSocket · STT/TTS · PostgreSQL", full:"Real-Time AI Voice Interview & Assessment Agent", bullets:[
  "In progress. Analyses a candidate's résumé and the job description to generate personalised technical and behavioural interview questions.",
  "Real-time voice conversation with speech-to-text and text-to-speech, context management and adaptive follow-up questions.",
  "Evaluation pipeline that scores answers for relevance, technical correctness and completeness, then writes structured feedback and an assessment report."]});

addNode("adk","Google ADK","agents","skill","google adk agent development kit agents framework orchestration","Agent framework used at Colligence Research.");
addNode("langgraph","LangGraph","agents","skill","langgraph graph stateful agents orchestration workflow","Stateful agent graphs at work, and the conversation flow of the voice interview agent.");
addNode("langchain","LangChain","agents","skill","langchain chains agents tools llm framework","LLM application framework used alongside ADK and LangGraph.");
addNode("toolcall","Tool calling","agents","skill","tool calling function calling tools agents invoke call","Tool and function calling into specialised tools and external business systems.");
addNode("orch","Agent orchestration","agents","skill","agent orchestration workflow coordination agents automate","Coordinating multi-step tasks across agents and tools.");
addNode("state","State management","agents","skill","state management memory workflow graph","Explicit workflow state so multi-step agents stay predictable and debuggable.");
addNode("structured","Structured outputs","agents","skill","structured outputs json schema reliable parsing","Schema-shaped LLM outputs that downstream business systems can trust.");
addNode("multiagent","Multi-agent systems","agents","skill","multi agent systems orchestration routing specialised agents","Multi-agent workflows that route work to specialised tools and agents.");
addNode("multistep","Multi-step workflows","agents","skill","multi step tasks workflows planning agents automation","Business processes broken into coordinated, inspectable agent steps.");
addNode("hitl","Human-in-the-loop","agents","skill","human in the loop approval review oversight workflows","A person approves the steps that matter before the agent acts on them.");
addNode("rag","RAG","retrieval","skill","rag retrieval augmented generation grounded documents knowledge","RAG pipelines at Colligence Research, from document ingestion to grounded response generation.");
addNode("ingest","Document ingestion","retrieval","skill","document ingestion processing parsing loading documents files","Stage 1 of the RAG pipeline: bringing enterprise documents in and processing them.");
addNode("emb","Embeddings","retrieval","skill","embeddings vectors encode semantic representation","Stage 2: turning text into vectors for semantic retrieval.");
addNode("vret","Vector retrieval","retrieval","skill","vector retrieval similarity nearest neighbour search","Stage 3: pulling the most relevant passages. The same idea this page runs on.");
addNode("ctxasm","Context assembly","retrieval","skill","context assembly prompt construction passages","Stage 4: selecting and ordering retrieved passages for the model.");
addNode("grounded","Grounded generation","retrieval","skill","grounded generation hallucination answers sources factual","Stage 5: answers grounded in retrieved context, not model guesses.");
addNode("semsearch","Semantic search","retrieval","skill","semantic search meaning query retrieval","Search by meaning, not just keywords.");
addNode("ctxmgmt","Context management","retrieval","skill","context management memory window conversation history","Keeping the right context in the window, across RAG answers and long voice interviews.");
addNode("llms","LLMs","models","skill","llms large language models generation llm gpt","The engine under every application on this map.");
addNode("slm","Small LMs","models","skill","small language model slm built from scratch gpt language model training spark","Built a small language model of my own after long conversations with GPT. Then fine-tuned many more.");
addNode("cnn","CNN","models","skill","cnn convolutional neural network deep learning vision image classification densenet","A CNN binary classifier on retinal images, from the IEEE paper.");
addNode("medimg","Medical imaging","models","skill","medical imaging retinal fundus images healthcare diagnosis vision cardiovascular","Retinal (fundus) images as model input for cardiovascular risk prediction.");
addNode("prompt","Prompt engineering","models","skill","prompt engineering prompting instructions","Designing prompts and instructions for reliable task behaviour.");
addNode("ft","Fine-tuning","models","skill","fine tuning finetune adapt training domain","Adapting pretrained language models to domain-specific tasks.");
addNode("lora","PEFT / LoRA","models","skill","peft lora adapters parameter efficient fine tuning","Parameter-efficient fine-tuning, used in the ERP Audit Assistant.");
addNode("torch","PyTorch","models","skill","pytorch deep learning training torch","Training framework for model training and fine-tuning.");
addNode("hf","Hugging Face","models","skill","hugging face transformers models hub","Transformers for model loading, training and inference.");
addNode("infer","Model inference","models","skill","model inference serving predictions runtime","Fine-tuned models running inside real application workflows.");
addNode("deploy","Model deployment","models","skill","deployment inference serving production devops runtime","Getting models from a notebook into production.");
addNode("mcp","MCP","finance","skill","mcp model context protocol tools server integration","MCP tools that expose enterprise data and business operations to LLMs, at work and in the ERP project.");
addNode("tally","Tally XML","finance","skill","tally xml erp accounting connector integration","Python integration layer over Tally's XML API: retrieve data, run supported operations, extract reports.");
addNode("entapi","Enterprise systems","finance","skill","enterprise apis business systems integration external databases","Agents and tools wired into external business systems and APIs.");
addNode("tb","Trial Balance","finance","skill","trial balance accounting report validation finance","Report extracted and validated through the Tally integration.");
addNode("pl","Profit & Loss","finance","skill","profit loss p&l accounting report finance","Report extracted and validated through the Tally integration.");
addNode("bs","Balance Sheet","finance","skill","balance sheet accounting report finance","Report extracted and validated through the Tally integration.");
addNode("ledger","Ledger","finance","skill","ledger accounting management finance books","Ledger management in the Flutter app, plus ledger report validation.");
addNode("audit","Audit support","finance","skill","audit support assistant compliance finance","Validated reports that support accounting and audit operations.");
addNode("aq","AI business queries","finance","skill","accounting queries natural language finance questions ask business","AI-assisted business queries: ask the books in plain language.");
addNode("freport","Report validation","finance","skill","financial reporting reports validation checking structured data finance","Structured data validation and automated report checking for financial operations.");
addNode("python","Python","eng","skill","python programming backend scripting","Primary language across every project.");
addNode("sql","SQL","eng","skill","sql queries relational database","Relational data work since the Code Origin internship.");
addNode("fastapi","FastAPI","eng","skill","fastapi api backend python service","Python services for AI backends, including the voice interview agent.");
addNode("rest","REST APIs","eng","skill","rest apis backend services http api","From the internship onward: REST APIs for web apps and enterprise AI.");
addNode("pg","PostgreSQL","eng","skill","postgresql postgres database relational","Database for the enterprise AI apps, the ERP assistant and the interview agent.");
addNode("mysql","MySQL","eng","skill","mysql database relational","Relational database experience.");
addNode("docker","Docker","eng","skill","docker containers deployment devops","Containerised deployment.");
addNode("git","Git","eng","skill","git version control","Version control.");
addNode("flutter","Flutter","eng","skill","flutter mobile app ui frontend dart interface","Front-end for the ERP accounting app.");
addNode("dart","Dart","eng","skill","dart flutter language mobile","The language behind the Flutter app.");
addNode("js","JavaScript","eng","skill","javascript web frontend js","Web development, including this site.");
addNode("ts","TypeScript","eng","skill","typescript web frontend types ts","Typed web development.");
addNode("langsmith","LangSmith","obs","skill","langsmith tracing observability evals debugging monitoring","Tracing and evaluation: the debugger for agents.");
addNode("tracing","Tracing","obs","skill","tracing traces spans observability debug monitoring","Every agent step recorded and inspectable.");
addNode("wfeval","LLM evaluation","obs","skill","llm evaluation evals testing reliability eval model evaluation","Evaluations that catch regressions in agent workflows and score model answers.");
addNode("failure","Debugging tool calls","obs","skill","failure inspection debugging errors reliability debug tool interactions","Finding why a tool interaction failed, then fixing it.");
addNode("webrtc","WebRTC","voice","skill","webrtc real time audio voice streaming browser","Real-time audio between the candidate's browser and the agent.");
addNode("ws","WebSocket","voice","skill","websocket realtime streaming events socket","Streaming events between the interview UI and the backend.");
addNode("stt","Speech-to-text","voice","skill","speech to text stt transcription asr voice","The candidate speaks; the agent reads.");
addNode("tts","Text-to-speech","voice","skill","text to speech tts voice synthesis","The agent answers out loud.");
addNode("followup","Adaptive follow-ups","voice","skill","adaptive follow up questions interview conversation","Follow-up questions that depend on what the candidate just said.");
addNode("assess","Answer assessment","voice","skill","answer assessment scoring relevance correctness completeness feedback report","Scores each answer for relevance, technical correctness and completeness, then writes the report.");
addNode("jdmatch","Résumé + JD analysis","voice","skill","resume job description analysis personalised questions candidate","Reads the résumé and the job description to write personalised questions.");

const EDGES_OF = {
  vijay:["colligence","codeorigin","svit","p_voice","p_erp","p_paper"],
  svit:["p_paper","slm"],
  colligence:["python","llms","rest","pg","adk","langgraph","langchain","toolcall","state","structured","multiagent","multistep","orch","hitl","rag","ingest","emb","vret","ctxasm","grounded","semsearch","ctxmgmt","mcp","entapi","freport","prompt","langsmith","tracing","wfeval","failure"],
  codeorigin:["rest","sql"],
  p_paper:["cnn","medimg"],
  p_erp:["flutter","dart","python","pg","tally","mcp","llms","lora","ft","torch","hf","infer","deploy","tb","pl","bs","ledger","audit","aq","freport"],
  p_voice:["python","fastapi","langgraph","llms","pg","webrtc","ws","stt","tts","followup","assess","jdmatch","ctxmgmt","wfeval"]
};
/* project / org nodes → detail document */
const NODE_DOC = {vijay:"about", svit:"paper", colligence:"coll", codeorigin:"intern", p_voice:"voice", p_erp:"erp", p_paper:"paper"};

/* ===== 02 the tour (scroll chapters) ===== */
const CHAPTERS = [
  {k:"agents", title:"Agents that do real work.", focus:"langgraph", doc:"coll",
   body:"At Colligence Research I design multi-step agent workflows on <b>Google ADK</b>, <b>LangGraph</b> and <b>LangChain</b>: tool calling, explicit state management, structured outputs and integrations with external business systems, with a human in the loop where it matters.",
   flow:["plan","call tools","update state","human check","output"], chips:["adk","langgraph","langchain","toolcall","state","multiagent"],
   ev:"Experience · Colligence Research, Feb 2025 – now", say:"Agents: plan, call tools, keep state. My kind of people."},
  {k:"retrieval", title:"Answers grounded in documents.", focus:"rag", doc:"coll",
   body:"I build <b>RAG pipelines</b> end to end, so the model answers from the company's own documents instead of guessing: document ingestion, embedding generation, vector retrieval, context assembly and knowledge-grounded responses.",
   flow:["ingest","embed","retrieve","assemble","ground"], chips:["rag","ingest","emb","vret","ctxasm","grounded"],
   ev:"Experience · Colligence Research, Feb 2025 – now", say:"RAG: answers from documents, not vibes."},
  {k:"finance", title:"LLMs, meet the ledger.", focus:"p_erp", doc:"erp",
   body:"A Python integration layer connects <b>Tally ERP</b> to AI applications through <b>MCP</b> tools: structured financial data retrieval and supported accounting operations. Trial Balance, P&amp;L, Balance Sheet and Ledger reports are extracted and validated, and a Flutter app adds ledger management and AI-assisted business queries.",
   flow:["Tally XML","MCP tools","LLM","validate","audit"], chips:["mcp","tally","tb","pl","bs","ledger","audit"],
   ev:"Project · AI-Powered ERP Accounting Intelligence & Audit Assistant", say:"LLMs + Tally via MCP. Accounting can't hallucinate."},
  {k:"voice", title:"An interviewer you can talk to.", focus:"p_voice", doc:"voice",
   body:"In progress: a <b>real-time voice interview agent</b>. It reads the candidate's résumé and the job description, asks personalised questions by voice over <b>WebRTC</b>, adapts its follow-ups, and scores every answer for relevance, correctness and completeness.",
   flow:["résumé + JD","questions","voice","follow-up","assess"], chips:["webrtc","ws","stt","tts","langgraph","fastapi"],
   ev:"Project · Real-Time AI Voice Interview & Assessment Agent · in progress", say:"Voice interviews in real time. Still training this one."},
  {k:"models", title:"From a CNN paper to LoRA.", focus:"p_paper", doc:"paper",
   body:"It started with a <b>CNN</b> that predicts cardiovascular risk from retinal images, published at <b>IEEE ICCTDC 2025</b>. Today it's <b>PEFT/LoRA</b> fine-tuning with PyTorch and Hugging Face: adapting pretrained models to domain tasks and running their inference inside real applications.",
   flow:["retina","CNN","risk","→ LoRA","inference"], chips:["cnn","medimg","slm","lora","torch","hf"],
   ev:"IEEE paper · ERP Audit Assistant (PEFT/LoRA)", say:"Published at IEEE, then fine-tuning LLMs. Range!"},
  {k:"obs", title:"Every step, traced.", focus:"langsmith", doc:"coll",
   body:"An agent you can't trace is an agent you can't trust. I use <b>LangSmith</b> tracing and evaluation to inspect agent execution, debug tool interactions and improve workflow reliability.",
   flow:["run","trace","evaluate","fix"], chips:["langsmith","tracing","wfeval","failure"],
   ev:"Experience · Colligence Research", say:"Everything's traced in LangSmith. Even me."},
  {k:"eng", title:"Built on solid backends.", focus:"python", doc:"intern",
   body:"<b>Python</b>, SQL, FastAPI and REST APIs over PostgreSQL and MySQL, containerised with Docker, with Flutter and Dart when the product needs an app. It started at Code Origin: REST API endpoints, relational databases and server-side business logic.",
   flow:["API","database","container","app"], chips:["python","fastapi","rest","pg","docker","flutter"],
   ev:"Experience · Code Origin, Backend Developer Intern, 2023–24", say:"APIs and Postgres: the boring parts that keep agents alive."}
];

/* ===== 03 the journey (a training run) ===== */
const JOURNEY = [
  {id:"ckpt-0", tag:"init", file:"init.pt", date:"Jul 2025 · CGPA 8.6", title:"Information Science student.", org:"Sai Vidya Institute of Technology · Bengaluru", score:.12,
   body:"B.E. in Information Science at Sai Vidya Institute of Technology, Bengaluru: graduated July 2025 with a CGPA of 8.6/10. Where the weights were initialised.",
   tags:["B.E. Information Science","CGPA 8.6/10","Class of 2025"], vis:"term", color:"#cfd6e6",
   term:["$ enroll --college \"Sai Vidya Institute of Technology\"","  branch    Information Science & Engineering","  degree    B.E.","  graduated July 2025","  cgpa      8.6 / 10","✓ weights initialised · curiosity=high"]},
  {id:"ckpt-1", tag:"warm-up", file:"warmup-code-origin.pt", date:"Nov 2023 – Jan 2024", title:"First production code.", org:"Code Origin · Backend Developer Intern", score:.24,
   body:"My first internship: REST APIs, relational databases, server-side business logic and data handling for web applications. Real systems, real users.",
   tags:["REST APIs","SQL","Backend"], vis:"term", color:"#ff6b8b",
   term:["$ curl -X POST /api/v1/resources","HTTP/1.1 201 Created","$ psql -c \"\\dt\"","  relations ok","✓ backend fundamentals: learned"]},
  {id:"ckpt-2", tag:"the spark", file:"spark-slm.pt", date:"During college", title:"Talked to GPT until I built my own model.", org:"Self-driven · language models", score:.42,
   body:"My AI journey started with conversations with GPT. Those turned into building a small language model of my own, and then fine-tuning many more. Enter this checkpoint to train a toy one, right in your browser.",
   tags:["GPT","Small LMs","Fine-tuning"], vis:"slm", color:"#b48cff"},
  {id:"ckpt-3", tag:"IEEE", file:"ieee-icctdc-2025.pt", date:"Jul 2025", title:"Published at IEEE.", org:"ICCTDC 2025 · Hassan, India", score:.6,
   body:"“Cardiovascular Risk Prediction System Using Retinal Images”, written with my project mates. A CNN-based binary classifier reads blood-vessel structures and anomalies in retinal images to predict cardiovascular risk, behind a web GUI for clinicians. Reported accuracy: 95%.",
   tags:["CNN","DenseNet121","Medical imaging","IEEE Xplore"], vis:"cnn", color:"#59d0ff",
   authors:"Anisha Gazi · Sanjana Gopal Hegde · Vijay Vishveshwar Bhat · Vineetha Maiya U · Priya Arundhati",
   venue:"2025 International Conference on Computing Technologies & Data Communication (ICCTDC), 4–5 July 2025, Hassan, India. DOI 10.1109/ICCTDC64446.2025.11158918",
   links:[["Read on IEEE Xplore ↗","paper"],["DOI ↗","doi"]]},
  {id:"ckpt-4", tag:"joined", file:"colligence-intern.pt", date:"Feb 2025", title:"AI Engineer Intern at Colligence.", org:"Colligence Research · Bengaluru", score:.71,
   body:"Joined Colligence Research, a compound AI startup that builds intelligence for business. New domain, steeper learning: agents, MCP and RAG on real business systems.",
   tags:["Agents","MCP","RAG"], vis:"term", color:"#ffb454", links:[["colligence.in ↗","company"]],
   term:["$ onboard --org \"Colligence Research\" --role \"AI Engineer Intern\"","  stack   python · google-adk · langgraph · langchain","  tools   mcp · postgres · langsmith","  domain  real business systems","✓ intern onboarded · Feb 2025"]},
  {id:"ckpt-5", tag:"full-time", file:"ai-engineer.pt", date:"After the internship", title:"Converted to full-time AI Engineer.", org:"Colligence Research", score:.82,
   body:"Converted to full-time. Agent workflows on Google ADK, LangGraph and LangChain; RAG pipelines; MCP + Tally for financial-report validation; LangSmith traces on everything.",
   tags:["Google ADK","LangGraph","Tally + MCP","LangSmith"], vis:"rank", rank:1, color:"#5fe3a1"},
  {id:"ckpt-6", tag:"promoted", file:"ai-product-engineer.pt", date:"Recently", title:"Promoted to AI Product Engineer.", org:"Colligence Research", score:.92,
   body:"Recently promoted to AI Product Engineer: from building agents to shaping the AI products they live in.",
   tags:["AI products","Agents","Enterprise AI"], vis:"rank", rank:2, color:"#7af5ff"},
  {id:"ckpt-7", tag:"next", file:"next.pt", date:"Pending", title:"The next hard problem.", org:"Your team?", score:.98, future:true,
   body:"Training continues. If you're building agentic systems, RAG or enterprise AI products, let's talk.",
   tags:["Open to talk"], vis:"term", color:"#f4efe4",
   term:["$ await vijay.next_checkpoint()","  status   waiting for your message…","  inbox    "+LINKS.email,"→ run `hire` in the console, or scroll to contact"]}
];
const RANKS = ["AI Engineer Intern","AI Engineer","AI Product Engineer"];

/* ===== 04 the detail (attention reader) ===== */
const GROUPS = {me:"About", svit:"SVIT", paper:"IEEE paper", coll:"Colligence", intern:"Code Origin", voice:"Voice Agent", erp:"ERP Audit Assistant"};
const GROUP_DOC = {me:"about", svit:"about", paper:"paper", coll:"coll", intern:"intern", voice:"voice", erp:"erp"};
// [aliases (|), semantic tags, groups, chain:order, detail]
const VOCAB = [
  ["Vijay","me","me","","That's me: an AI Product Engineer building LLM-powered applications, agentic systems and enterprise AI."],
  ["AI Product Engineer|Product Engineer","me agents enterprise","me coll","career:6","AI Product Engineer at Colligence Research: recently promoted from AI Engineer."],
  ["AI Engineer","me agents models","coll","career:5","Full-time AI Engineer at Colligence Research after the internship."],
  ["Bangalore|Bengaluru","me","me","","Based in Bengaluru, Karnataka."],
  ["Sai Vidya Institute of Technology|SVIT","me","me svit paper","career:0","B.E. Information Science, Sai Vidya Institute of Technology, Bengaluru. Graduated July 2025 with a CGPA of 8.6/10."],
  ["GPT","models agents","me","career:2","Where it started: long conversations with GPT about how language models work."],
  ["small language model|SLM","models training","me","career:3","A small language model of my own, built after those GPT conversations."],
  ["fine-tuned","models training","me erp","career:3","After the first SLM I fine-tuned many more models."],
  ["project mates","me","paper svit","","Co-authors: Anisha Gazi, Sanjana Gopal Hegde, Vineetha Maiya U and Priya Arundhati."],
  ["IEEE","eval vision","paper me","career:4","Published in the 2025 International Conference on Computing Technologies & Data Communication (ICCTDC), on IEEE Xplore."],
  ["ICCTDC 2025","eval me","paper","career:4","International Conference on Computing Technologies & Data Communication, 4–5 July 2025, Hassan, India."],
  ["Hassan","me","paper","","Conference location: Hassan, Karnataka."],
  ["intern","me agents","coll","career:5","Feb 2025: joined Colligence Research as an AI Engineer Intern."],
  ["Colligence|Colligence Research","me enterprise","me coll","career:5","Colligence Research: a compound AI startup in Bengaluru that builds intelligence for business. Feb 2025 – now."],
  ["Code Origin","me backend","me intern","career:1","Backend Developer Intern at Code Origin, Nov 2023 – Jan 2024."],
  ["next hard problem","me","me","career:7","Open to new problems: agentic systems, RAG, enterprise AI products. Say hi."],
  ["Cardiovascular Risk Prediction System Using Retinal Images","vision health","paper","","The paper's full title. DOI 10.1109/ICCTDC64446.2025.11158918."],
  ["CNN","vision models","paper","paper:1","A convolutional neural network: the binary classifier at the heart of the paper."],
  ["DenseNet121","vision models framework","paper","paper:1","DenseNet121, listed among the paper's author keywords."],
  ["binary classifier","vision models eval","paper","paper:2","Two classes in, one decision out: at risk or not."],
  ["retinal images","vision data health","paper","paper:0","Fundus images of the retina: the model's input."],
  ["blood vessel structures","vision health data","paper","paper:0","Retinal vessel patterns the model learns to read."],
  ["anomalies","vision health","paper","paper:0","Abnormalities in the retina associated with cardiovascular risk."],
  ["cardiovascular risk","health","paper","paper:3","The prediction target: risk of cardiovascular disease, such as heart attacks."],
  ["risk prediction","health eval","paper","paper:3","The output a clinician sees after uploading a scan."],
  ["95% accuracy","eval","paper","paper:3","Accuracy reported in the paper's abstract."],
  ["web GUI","app backend","paper","paper:4","A web interface where healthcare professionals upload retinal images."],
  ["healthcare professionals","health","paper","paper:5","The intended users: clinicians screening for early risk."],
  ["non-invasive","health","paper","","No blood test, no procedure: just a photo of the retina."],
  ["agents|agent workflows","agents","coll","agent:1","Multi-step agent workflows that call tools and external business systems."],
  ["multi-step","agents","coll","agent:0","Business tasks broken into coordinated, inspectable steps."],
  ["Google ADK","agents framework","coll","","Google's Agent Development Kit, one of my main orchestration frameworks."],
  ["LangGraph","agents framework state","coll voice","","Stateful agent graphs: at work, and for the voice agent's conversation flow."],
  ["LangChain","agents framework models","coll","","LLM application framework, used alongside ADK and LangGraph."],
  ["tools|tool calling","agents integration","coll","agent:2","Tool calling into specialised tools and enterprise systems."],
  ["business systems|enterprise apis","integration enterprise backend","coll","agent:2","External business systems and APIs that agents read from and act on."],
  ["state|state management","agents state","coll","agent:3","Explicit workflow state so multi-step agents stay predictable and debuggable."],
  ["traces|trace|tracing","obs eval agents","coll","agent:4","Tracing to inspect agent execution and debug tool interactions."],
  ["workflow","agents obs","coll","agent:4","Multi-step workflows, made reliable with traces and evals."],
  ["evaluation","eval obs","coll voice","agent:5","Evaluation runs that show whether a change made the workflow better or worse."],
  ["LangSmith","obs eval framework","coll","agent:5","LangSmith: tracing and evaluation. The debugger for agents."],
  ["reliable|reliability","eval obs","coll","agent:6","The point of all that tracing: agents that work every time, not just in the demo."],
  ["MCP","integration agents finance","coll erp","erp:2","MCP tools that expose enterprise data and business operations to LLMs."],
  ["RAG","retrieval","coll","","Retrieval-augmented generation pipelines, built end to end at Colligence Research."],
  ["ingestion|document ingestion","retrieval data","coll","rag:0","RAG stage 1: document ingestion and processing."],
  ["embeddings","retrieval models","coll","rag:1","RAG stage 2: embedding generation for semantic search."],
  ["retrieval|vector retrieval","retrieval","coll","rag:2","RAG stage 3: vector retrieval of the most relevant passages."],
  ["context|context assembly","retrieval state","coll","rag:3","RAG stage 4: context assembly for the model."],
  ["grounded|grounded responses|grounded generation","retrieval eval","coll","rag:4","RAG stage 5: knowledge-grounded responses. Answers come from sources."],
  ["structured data validation","finance eval data","coll erp","","Validating structured financial data before anyone relies on it."],
  ["report checking","finance eval","coll erp","","Automated report-checking workflows for financial operations."],
  ["LLMs|LLM","models agents retrieval","coll erp voice","erp:3","The engine under everything, wired into real business systems."],
  ["Tally","finance integration","erp","erp:0","Tally ERP, reached through a Python integration layer over its XML API."],
  ["XML API|XML interface","integration finance backend","erp","erp:1","Tally's XML API: the protocol the integration layer speaks."],
  ["retrieve financial data","finance integration retrieval","erp","erp:4","An MCP tool capability: pull structured financial data from Tally."],
  ["supported operations","finance integration agents","erp","erp:4","MCP tools that run supported accounting operations."],
  ["report extraction","finance integration data","erp","erp:5","Pulling reports out of Tally for validation."],
  ["validated|validate|validation","finance eval","erp coll","erp:5","Report validation: Trial Balance, P&L, Balance Sheet, Ledger."],
  ["Trial Balance","finance","erp","erp:6","Trial Balance reports, extracted and validated."],
  ["Profit & Loss","finance","erp","erp:6","Profit & Loss reports, extracted and validated."],
  ["Balance Sheet","finance","erp","erp:6","Balance Sheet reports, extracted and validated."],
  ["Ledger|ledgers","finance data","erp","erp:6","Ledger reports, extracted and validated."],
  ["audit support","finance eval","erp","erp:7","Validated reports that support accounting and audit operations."],
  ["PEFT/LoRA|LoRA","models training","erp","ft:1","PEFT/LoRA: parameter-efficient fine-tuning of pretrained models."],
  ["fine-tuning|fine-tune","models training","erp","ft:0","Adapting pretrained language models to domain-specific tasks."],
  ["inference","models backend","erp","ft:2","Model inference integrated into the application workflows."],
  ["AI-assisted queries|business queries","finance models agents","erp","erp:7","Ask the books in plain language: AI-assisted business queries."],
  ["ERP Audit Assistant","finance enterprise app","erp","","Project: AI-Powered ERP Accounting Intelligence & Audit Assistant."],
  ["Flutter","app backend","erp","","Flutter (Dart) front-end for the accounting app."],
  ["ledger management","finance app data","erp","","Ledger management in the Flutter app."],
  ["accounting workflows","finance agents","erp coll","","Business and accounting workflows, automated."],
  ["financial reporting","finance data","erp","","Financial reporting inside the app."],
  ["PostgreSQL","backend data","coll erp voice","","PostgreSQL under the enterprise AI apps, the ERP assistant and the interview agent."],
  ["Python","backend","coll erp voice","","Primary language across every project."],
  ["REST APIs|REST API","backend integration","coll intern","","REST APIs, from my internship to enterprise AI backends."],
  ["relational databases|databases","backend data","intern","","Relational databases integrated into web backends."],
  ["backend developer intern","me backend","intern","career:1","My first role: Backend Developer Intern at Code Origin."],
  ["backend functionality","backend","intern","","Backend functionality for web applications."],
  ["server-side business logic","backend","intern","","Server-side business logic, database operations and data handling."],
  ["web applications","backend app","intern","","The web applications those backends served."],
  ["enterprise AI applications","enterprise models agents","coll","","Enterprise AI applications with Python, LLMs, REST APIs and PostgreSQL."],
  ["Voice Interview Agent","voice agents app","voice me","","Project, in progress: Real-Time AI Voice Interview & Assessment Agent."],
  ["in progress","voice","voice","","Still being built. The design is done; the pieces are coming together."],
  ["résumé|resume","voice data","voice","voice:0","Input one: the candidate's résumé."],
  ["job description","voice data","voice","voice:0","Input two: the job description the candidate applied for."],
  ["personalised questions","voice agents","voice","voice:1","Interview questions generated for this candidate and this role."],
  ["technical","voice eval","voice","voice:1","Technical questions drawn from the job's requirements."],
  ["behavioural","voice","voice","voice:1","Behavioural questions about how the candidate works."],
  ["real time","voice backend","voice","","The interview happens live, by voice."],
  ["WebRTC","voice backend integration","voice","voice:2","WebRTC carries the live audio."],
  ["WebSocket","voice backend integration","voice","voice:2","WebSocket streams events between the UI and the backend."],
  ["speech-to-text","voice models","voice","voice:2","The candidate's speech, transcribed for the model."],
  ["text-to-speech","voice models","voice","voice:3","The agent's reply, spoken out loud."],
  ["context management","voice state retrieval","voice","voice:3","Keeping the whole conversation in view across a long interview."],
  ["adaptive follow-up questions","voice agents","voice","voice:3","Follow-ups that depend on what the candidate just said."],
  ["FastAPI","backend voice","voice","","FastAPI serves the interview backend."],
  ["evaluation pipeline","voice eval","voice","voice:4","The pipeline that scores each answer."],
  ["relevance","eval voice","voice","voice:5","Score one: did the answer address the question?"],
  ["technical correctness","eval voice","voice","voice:5","Score two: was it right?"],
  ["completeness","eval voice","voice","voice:5","Score three: did it cover everything?"],
  ["structured feedback","voice eval data","voice","voice:6","Feedback the candidate and the recruiter can both read."],
  ["assessment report","voice eval data","voice","voice:6","The final report on the candidate."]
];
const DOCS = [
  {id:"about", name:"The story", kind:"origin → now",
   text:"I'm {Vijay}, an {AI Product Engineer} in {Bengaluru}. It started at {Sai Vidya Institute of Technology}, talking to {GPT} until I built my own {small language model} and {fine-tuned} many more. With my {project mates} I published an {IEEE} paper: a {CNN} that predicts {cardiovascular risk} from {retinal images}. In Feb 2025 I joined {Colligence} Research as an {intern}. Now I build {agents} with {Google ADK}, {LangGraph} and {LangChain}, {RAG} pipelines that stay {grounded}, and {MCP} tools that let {LLMs} {validate} {ledgers} in {Tally}. I {trace} every {workflow} in {LangSmith}, and I'm building a {Voice Interview Agent}. Next: the {next hard problem}."},
  {id:"paper", name:"IEEE paper", kind:"ICCTDC 2025",
   text:"Our {IEEE} paper, {Cardiovascular Risk Prediction System Using Retinal Images}, was presented at {ICCTDC 2025} in {Hassan} with my {project mates} from {SVIT}. A {CNN} {binary classifier} built around {DenseNet121} reads {blood vessel structures} and {anomalies} in {retinal images} to predict {cardiovascular risk}. A {web GUI} lets {healthcare professionals} upload a scan and get a {risk prediction}. It reached {95% accuracy}, and it's {non-invasive}: just a photo of the eye."},
  {id:"coll", name:"Colligence", kind:"Feb 2025 – now",
   text:"At {Colligence Research} I went from {intern} to {AI Engineer} to {AI Product Engineer}. I develop {enterprise AI applications} with {Python}, {LLMs}, {REST APIs} and {PostgreSQL} that automate business and {accounting workflows}. I design {multi-step} {agent workflows} on {Google ADK}, {LangGraph} and {LangChain}, with {tool calling}, {state management} and integrations with external {business systems}. I build {RAG} pipelines from {document ingestion} and {embeddings} to {vector retrieval}, {context assembly} and {grounded responses}, and {MCP} integrations that expose enterprise data and operations as tools. {Structured data validation} and automated {report checking} support financial operations, and {LangSmith} {tracing} and {evaluation} keep every {workflow} {reliable}."},
  {id:"voice", name:"Voice Agent", kind:"project · in progress",
   text:"The {Voice Interview Agent} is {in progress}. It reads a candidate's {résumé} and the {job description} to generate {personalised questions}, both {technical} and {behavioural}. The interview runs in {real time} over {WebRTC} and {WebSocket}: {speech-to-text} in, {text-to-speech} out, with {context management} and {adaptive follow-up questions} built on {LangGraph} and {FastAPI}. An {evaluation pipeline} scores every answer for {relevance}, {technical correctness} and {completeness}, then writes {structured feedback} and an {assessment report} into {PostgreSQL}."},
  {id:"erp", name:"ERP Audit Assistant", kind:"project",
   text:"The {ERP Audit Assistant} connects {Tally} ERP to AI applications. A {Python} integration layer over Tally's {XML API}, exposed as {MCP} tools, lets {LLMs} {retrieve financial data} and run {supported operations}. {Report extraction} and {validation} cover {Trial Balance}, {Profit & Loss}, {Balance Sheet} and {Ledger} reports for {audit support}. Pretrained models are adapted with {PEFT/LoRA} {fine-tuning}, and their {inference} runs inside the workflows. A {Flutter} app handles {ledger management}, {accounting workflows}, {financial reporting} and {AI-assisted queries}, with {PostgreSQL} underneath."},
  {id:"intern", name:"Code Origin", kind:"2023–24",
   text:"At {Code Origin} (Nov 2023 – Jan 2024) I was a {backend developer intern}. I developed {REST API} endpoints, integrated {relational databases} to support {backend functionality} for {web applications}, and implemented {server-side business logic}, database operations and data handling. Everything I've built since stands on that foundation."}
];
