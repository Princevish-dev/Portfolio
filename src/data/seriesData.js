export const profiles = [
  { name: 'Recruiter', initials: 'R', tone: 'red', description: 'The quick overview' },
  { name: 'Developer', initials: 'P', tone: 'blue', description: 'The builder’s cut' },
  { name: 'Guest', initials: '✦', tone: 'gold', description: 'Surprise me' },
];

export const contactDetails = {
  email: 'princevishwakarma1222@gmail.com',
  phone: '+917275723805',
  phoneLabel: '+91 7275723805',
};

export const projects = [
  {
    id: 'krishivani',
    title: 'KrishiVani',
    category: 'Multimodal agronomy agent',
    period: 'Jul 2026',
    architectureSteps: ['WhatsApp / Twilio', 'Async FastAPI', 'Antigravity ADK', 'Gemini Pro Vision / Bhashini'],
    detailRows: [
      ['Channel & audience', 'WhatsApp-native service for Indian smallholder farmers'],
      ['AI pipeline', 'Specification-driven ADK · Gemini Pro Vision · Bhashini'],
      ['Processing', 'Crop images · regional speech'],
      ['Reliability', 'Async FastAPI webhooks · zero-disk byte-stream buffers'],
    ],
    image: 'https://images.unsplash.com/photo-1586772002130-b0f3daa6288b?auto=format&fit=crop&w=1000&q=85',
    imagePosition: 'center 55%',
    accent: '#e5a84b',
    summary: 'A fault-tolerant, WhatsApp-native AI agent bringing voice-based, localized crop-disease guidance to Indian smallholder farmers.',
    problem: 'Make localized crop-disease diagnostics and actionable remedies accessible through a familiar WhatsApp and voice workflow.',
    architecture: 'Twilio WhatsApp webhooks → asynchronous FastAPI handling → Antigravity ADK orchestration → Gemini Pro Vision and Bhashini for image and regional-speech processing.',
    stack: ['Python', 'FastAPI', 'Antigravity ADK', 'Google Gemini Pro Vision', 'Bhashini API', 'Twilio Webhooks'],
    github: 'https://github.com/Princevish-dev/KrishiVani',
    demo: '',
    mark: 'KV',
  },
  {
    id: 'agent-saathi',
    title: 'Agent Saathi',
    category: 'Multi-agent AI companion',
    period: 'Apr 2026',
    architectureSteps: ['User request', 'Gemini agents', 'ADK · MCP tools', 'Memory · A2A'],
    detailRows: [
      ['ADK concepts', '15 advanced concepts implemented'],
      ['Agent patterns', 'Sequential · parallel · loop-based'],
      ['System capabilities', 'Long-term memory · context compaction · A2A · long-running-operation observability'],
    ],
    image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=1000&q=85',
    imagePosition: 'center 45%',
    accent: '#9e7cff',
    summary: 'A Google Gemini-powered multi-agent companion for personalized study planning, emotional support, and community outreach.',
    problem: 'Automate three distinct workflows—personalized study planning, emotional support, and community outreach—with a coordinated multi-agent system.',
    architecture: 'Google Gemini agents use sequential, parallel, and loop-based ADK patterns with custom tools and Model Context Protocol (MCP) tools.',
    stack: ['Python', 'Google Gemini AI', 'Agent Development Kit (ADK)', 'MCP Tools'],
    github: 'https://github.com/Princevish-dev/agent-saathi',
    demo: '',
    mark: 'AS',
  },
  {
    id: 'growthos',
    title: 'GrowthOS',
    category: 'AI marketing automation suite',
    period: 'Aug 2026',
    architectureSteps: ['Long-form content', 'Gemini generation', 'Competitor insights', 'Ad Studio · ROI'],
    detailRows: [
      ['Content workflow', 'Platform-ready social assets · ad copy'],
      ['Competitor pipeline', 'Market sentiment informs targeted generation'],
      ['Product tools', 'Analytics dashboard · Ad Studio · live HTML pages · financial ROI'],
    ],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85',
    imagePosition: 'center 50%',
    accent: '#57b7b2',
    summary: 'An end-to-end marketing automation platform that turns long-form content and competitor insights into campaign assets.',
    problem: 'Repurpose long-form content into platform-optimized social posts and ad copy, while using competitor sentiment to inform targeted generation.',
    architecture: 'Python and Streamlit interface → Google Gemini AI generation → competitor-intelligence pipeline → real-time analytics dashboard and Ad Studio.',
    stack: ['Python', 'Streamlit', 'Google Gemini AI', 'BeautifulSoup4', 'Pandas'],
    github: 'https://github.com/Princevish-dev/ai-for-marketers-hackathon-vishwak',
    demo: '',
    mark: 'GO',
  },
];

export const skillGroups = [
  { title: 'Languages', skills: ['Python', 'C++'] },
  { title: 'AI & Machine Learning', skills: ['Computer Vision', 'Bhashini ASR/TTS', 'Prompt Engineering'] },
  { title: 'Agentic AI & Frameworks', skills: ['Antigravity ADK', 'Model Context Protocol (MCP)', 'Streamlit'] },
  { title: 'Core Competencies', skills: ['DSA', 'DBMS', 'OOP', 'System Architecture'] },
  { title: 'Tools & DevOps', skills: ['Git/GitHub', 'GitHub Actions', 'Docker', 'Jira'] },
];

export const education = [
  {
    id: 'btech',
    degree: 'B.Tech · Computer Science & Engineering',
    institution: 'Lovely Professional University',
    location: 'Phagwara, Punjab',
    period: 'Aug 2025 – Present',
    result: 'CGPA 7.16',
  },
  {
    id: 'intermediate',
    degree: 'Intermediate · PCM',
    institution: 'Yashoda Inter College',
    location: 'Ghazipur, Uttar Pradesh',
    period: 'Apr 2023 – May 2024',
    result: '84.84%',
  },
  {
    id: 'matriculation',
    degree: 'Matriculation',
    institution: 'Swami Vivekanand UMV',
    location: 'Ghazipur, Uttar Pradesh',
    period: 'Apr 2021 – May 2022',
    result: '81.33%',
  },
];

export const certifications = [
  { title: 'Python Programming Course: Beginner to Advanced', issuer: 'GUVI' },
  { title: 'Complete Generative AI & Prompt Engineering Course', issuer: 'GUVI' },
  { title: 'CS107: C++ Programming', issuer: 'Saylor University' },
];

export const achievements = [
  'Participated in the AI for Marketers Hackathon on HackIndia.',
  'Solving DSA problems on LeetCode and other coding platforms.',
];

export const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/Princevish-dev', icon: 'github' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/prince-vishwakarma405', icon: 'linkedin' },
  { name: 'Email', href: `mailto:${contactDetails.email}`, icon: 'mail' },
];
