export type Project = {
  id: string; number: string; title: string; category: string; summary: string;
  stack: string[]; details: string[]; status: string; accent: string;
  concept: string;
  repoUrl?: string;
  demoUrl?: string;
}
export const projects: Project[] = [
  {
    id: 'voice-agent', number: '01', title: 'Restaurant Voice Agent',
    demoUrl: 'https://ai-voice-receptionist-7swo.onrender.com',
    category: 'CONVERSATIONAL AI', summary: 'A code-built AI receptionist that handles inbound calls and restaurant reservation requests.',
    stack: ['Python', 'OpenAI API', 'Twilio', 'FastAPI', 'Webhooks'],
    details: ['Connects telephony with language understanding.', 'Interprets customer intent and routes requests into reservation logic.', 'Designed around real-time call handling and webhook-driven events.'],
    status: 'ENGINEERED', accent: '#58d8ff',
    concept: 'VOICE / INTENT / RESERVATION'
  },
  {
    id: 'whatsapp', number: '02', title: 'WhatsApp Support Automation',
    category: 'MESSAGING SYSTEMS', summary: 'Webhook-driven customer support automation using the WhatsApp Business API.',
    stack: ['Python', 'WhatsApp Business API', 'REST APIs', 'Webhooks'],
    details: ['Receives incoming customer messages through webhook listeners.', 'Routes requests through backend response logic.', 'Built directly in code rather than relying on drag-and-drop automation platforms.'],
    status: 'ENGINEERED', accent: '#71e6bd',
    concept: 'MESSAGE / ROUTE / RESPOND'
  },
  {
    id: 'fraud', number: '03', title: 'AI Fraud Detection System',
    repoUrl: 'https://github.com/Muneeb007j/fraud-detection-ai',
    category: 'MACHINE LEARNING', summary: 'An end-to-end transaction risk scoring system with a prediction API and React dashboard.',
    stack: ['Machine Learning', 'FastAPI', 'React', 'Python'],
    details: ['Serves transaction risk predictions through a backend API.', 'Pairs model inference with a React visualization dashboard.', 'Uses model evaluation and benchmarking as part of the workflow.'],
    status: 'PROJECT', accent: '#ffbd70',
    concept: 'SIGNAL / SCORE / INVESTIGATE'
  },
  {
    id: 'signbridge', number: '04', title: 'Sign Bridge',
    demoUrl: 'https://sign-bridge-15nx.onrender.com/',
    category: 'COMPUTER VISION', summary: 'An accessibility-focused Urdu Sign Language recognition and translation system.',
    stack: ['Computer Vision', 'Deep Learning', 'Transfer Learning', 'BiLSTM'],
    details: ['Used custom dataset engineering and transfer learning.', 'Developed a hybrid BiLSTM recognition approach.', 'Worked across data ingestion, training, evaluation, deployment, API infrastructure, and frontend.'],
    status: 'FINAL YEAR PROJECT', accent: '#c4a2ff',
    concept: 'GESTURE / RECOGNITION / LANGUAGE'
  },
  {
    id: 'defi', number: '05', title: 'On-Chain Prediction Market & DeFi Pool',
    repoUrl: 'https://github.com/Muneeb007j/DeFi-Liquidity-Pool-Token-Solidity-',
    category: 'BLOCKCHAIN / WEB3', summary: 'Decentralized smart contract systems with React interfaces and wallet integration.',
    stack: ['Solidity', 'Hardhat', 'React', 'MetaMask'],
    details: ['Built decentralized smart contract systems.', 'Applied structured testing and deterministic contract behavior.', 'Focused on security-first design patterns.'],
    status: 'PROJECT', accent: '#ff8f9e',
    concept: 'CONTRACT / LIQUIDITY / TRUST'
  },
  {
    id: 'nft', number: '06', title: 'NFT Marketplace',
    repoUrl: 'https://github.com/Muneeb007j/On-Chain-Prediction-Market-Solidity-',
    category: 'BLOCKCHAIN / WEB3', summary: 'A full-stack decentralized marketplace for minting, listing, and peer-to-peer trading.',
    stack: ['Solidity', 'IPFS', 'React'],
    details: ['Supports NFT minting and listing workflows.', 'Uses IPFS for decentralized metadata storage.', 'Includes wallet-based authentication and peer-to-peer trading.'],
    status: 'PROJECT', accent: '#f3a8ff',
    concept: 'MINT / STORE / EXCHANGE'
  },
  {
    id: 'pardes-guide', number: '07', title: 'Pardas Guide',
    category: 'WEB PLATFORM', summary: 'A public-facing web guide platform.',
    stack: ['Web Development'],
    details: ['Built as a publicly accessible web experience.', 'Explore the live platform to see its features.'],
    status: 'LIVE WEBSITE', accent: '#80c8ff',
    concept: 'GUIDE / DISCOVER / EXPLORE',
    demoUrl: 'https://pardes-ea3e1.web.app/en/home/'
  },
  {
    id: 'fatima-hopewell', number: '08', title: 'Fatima Hopewell Wellness & Psychological Center',
    category: 'WEB PLATFORM', summary: 'A public website for a wellness and psychological center.',
    stack: ['Web Development'],
    details: ['Created as a public-facing website for the center.', 'Explore the live website for its services and information.'],
    status: 'LIVE WEBSITE', accent: '#e7a9c8',
    concept: 'WELLNESS / CARE / SUPPORT',
    demoUrl: 'https://www.fatima-hope.org/'
  },
  {
    id: 'problem-design', number: '09', title: 'Competitive Programming Problem Designer',
    repoUrl: 'https://github.com/Muneeb007j/competitive-programming-problem',
    category: 'ALGORITHMS', summary: 'Original algorithm problems with constraints, adversarial LLM-based testing, and editorials.',
    stack: ['Algorithms', 'Python', 'LLM Testing'],
    details: ['Designed original algorithmic problems with defined constraints.', 'Used adversarial LLM-based testing.', 'Prepared editorial documentation and Python solutions under time and memory limits.'],
    status: 'EXPERIMENT', accent: '#f6d66e',
    concept: 'CONSTRAINT / TEST / SOLVE'
  }
]

export const skills = [
  { name: 'AI & AUTOMATION', items: ['AI voice agents', 'OpenAI APIs', 'LLM integration', 'RAG', 'Embeddings', 'Semantic search', 'Agent development', 'Prompt engineering', 'Conversational AI'] },
  { name: 'MESSAGING & INTEGRATION', items: ['WhatsApp Business API', 'Twilio', 'Webhooks', 'REST APIs', 'Code-based automation'] },
  { name: 'ML & DATA', items: ['Machine learning', 'Deep learning', 'Computer vision', 'Model evaluation', 'Feature engineering', 'ML pipelines', 'Model deployment'] },
  { name: 'ENGINEERING', items: ['Python', 'FastAPI', 'React.js', 'JavaScript', 'SQL', 'C/C++', 'Java', 'Git / GitHub'] },
  { name: 'BLOCKCHAIN & WEB3', items: ['Solidity', 'Hardhat', 'Smart contracts', 'MetaMask', 'IPFS'] }
]
