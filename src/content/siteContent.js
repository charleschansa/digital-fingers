export const stats = [
  { value: '20+', label: 'projects completed' },
  { value: '10+', label: 'systems developed' },
  { value: '15+', label: 'clients served' },
]

export const flagshipProduct = {
  title: 'BizOps',
  label: 'BizOps',
  summary: 'A business operations system that simplifies and automates how businesses run.',
  body:
    'BizOps helps businesses move from manual, scattered processes to one centralized system for customer management, staff coordination, billing, and workflow control.',
  positioning:
    'Digital Fingers is a digital solutions company. BizOps is our business operations product.',
  modules: [
    {
      title: 'CRM',
      text: 'Manage customers, leads, and relationships in one place.',
    },
    {
      title: 'HR Management',
      text: 'Organize employees, roles, and internal operations.',
    },
    {
      title: 'Billing',
      text: 'Handle quotations, invoices, and receipts with ease.',
    },
    {
      title: 'Automation',
      text: 'Reduce repetitive tasks and improve workflow efficiency.',
    },
    {
      title: 'Multi-Tenant',
      text: 'Support multiple businesses within a single system.',
    },
  ],
  challenges: [
    'Disorganized operations',
    'Manual processes',
    'Scattered tools',
    'Inefficiency in managing daily activities',
  ],
}

export const services = [
  {
    title: 'Custom Software Development',
    summary: 'We build systems tailored to solve real business problems.',
    points: [
      'Business systems and dashboards',
      'Internal tools and portals',
      'Tailored web applications',
      'Scalable solution architecture',
    ],
    body:
      'We design and build custom software around the way your business actually works, so the solution fits your operations instead of forcing your team into a generic process.',
    cta: 'Start a custom software project',
    image: '/products dashboard.jpg',
    alt: 'Custom software dashboard interface with analytics and operations data',
    message: 'Tailored systems built around your business reality.',
  },
  {
    title: 'AI & Smart Solutions',
    summary: 'Intelligent systems including chatbots, automation, and predictive tools.',
    points: [
      'AI chatbots and assistants',
      'Workflow automation',
      'Predictive and smart features',
      'Practical AI integration',
    ],
    body:
      'We help businesses apply AI where it creates real value, from faster customer support to smarter automation and decision support.',
    cta: 'Explore AI solutions',
    image: '/ARTIFICIAL INTELIGENCE.jpg',
    alt: 'AI interface representing smart business automation tools',
    message: 'Useful AI, not novelty for novelty&apos;s sake.',
  },
  {
    title: 'Website & Digital Presence',
    summary: 'Modern, conversion-focused websites built with React.',
    points: [
      'Responsive business websites',
      'Landing pages and lead funnels',
      'Conversion-focused content structure',
      'Performance-oriented frontends',
    ],
    body:
      'We create modern websites that help businesses present themselves clearly, build trust quickly, and turn visits into inquiries.',
    cta: 'Build your website',
    image: '/web design.jpg',
    alt: 'Responsive website design preview across desktop and mobile devices',
    message: 'A stronger digital presence that works as a business asset.',
  },
  {
    title: 'Business Automation & Digital Transformation',
    summary: 'Moving businesses from manual processes to efficient digital systems.',
    points: [
      'Process mapping and digitization',
      'Workflow redesign',
      'Operational system rollout',
      'Efficiency improvement initiatives',
    ],
    body:
      'We help teams replace repetitive manual work with cleaner digital workflows so operations become faster, more visible, and easier to scale.',
    cta: 'Automate your operations',
    image: '/sales and business analytics.jpg',
    alt: 'Business analytics interface representing automation and digital transformation',
    message: 'From manual bottlenecks to efficient digital flow.',
  },
  {
    title: 'Tech Consulting & Advisory',
    summary: 'Helping businesses choose, design, and improve their technology.',
    points: [
      'Technology planning',
      'System selection guidance',
      'Process and solution audits',
      'Digital strategy support',
    ],
    body:
      'We advise businesses on what to build, what to improve, and what technology choices will create the strongest long-term results.',
    cta: 'Book a consulting session',
    image: '/business analytics.jpg',
    alt: 'Consulting and analytics visual representing business technology strategy',
    message: 'Practical guidance that reduces guesswork and costly missteps.',
  },
  {
    title: 'Training & Tech Education',
    summary: 'Upskilling individuals and teams in digital tools and systems.',
    points: [
      'Team onboarding',
      'Digital tools training',
      'Practical workflow coaching',
      'Technology literacy support',
    ],
    body:
      'We help teams build confidence with the tools and systems they use so adoption is smoother and performance improves after launch.',
    cta: 'Plan a training session',
    image: '/creatives desk.jpg',
    alt: 'Team workspace representing training and digital skills development',
    message: 'Technology only helps when people know how to use it well.',
  },
]

export const otherSolutions = [
  {
    title: 'Pharmacy Management System',
    summary:
      'Manage inventory, track orders, and streamline pharmacy operations with a smart digital system.',
    outcome:
      'Reduces manual errors, improves visibility, and helps pharmacy teams move faster with more confidence.',
    image: '/products dashboard.jpg',
    features: [
      'Inventory tracking',
      'Sales and POS workflows',
      'Prescription and dispensing records',
      'Reporting dashboard',
    ],
    problemSolved:
      'Many pharmacies struggle with disconnected records, stock mistakes, and slow service. This system brings daily operations into one controlled workflow.',
  },
  {
    title: 'AI Chatbot System',
    summary:
      'Automate customer interactions with intelligent chatbots tailored to your business.',
    outcome:
      'Improves response speed, reduces support load, and gives businesses a 24/7 front line for customer engagement.',
    image: '/email us.jpg',
    features: [
      '24/7 support',
      'Customizable responses',
      'Lead capture and qualification',
      'Human handoff when needed',
    ],
    problemSolved:
      'Businesses often lose opportunities when no one responds quickly enough. The chatbot keeps conversations moving and supports customers instantly.',
  },
  {
    title: 'Sign Language Detection System',
    summary: 'Enhancing communication through real-time AI-powered gesture recognition.',
    outcome:
      'Improves accessibility, expands service reach, and turns intelligent technology into a practical advantage.',
    image: '/ARTIFICIAL INTELIGENCE.jpg',
    features: [
      'Accessibility support',
      'Real-time gesture detection',
      'AI-assisted interpretation flow',
      'Potential for digital service integration',
    ],
    problemSolved:
      'Communication barriers can exclude people from essential services. This system helps organizations serve more users through intelligent real-time support.',
  },
]

export const solutions = otherSolutions

export const inquiryOptions = [
  'BizOps Demo',
  ...services.map((service) => service.title),
  ...otherSolutions.map((solution) => solution.title),
  'Other',
]

export const portfolioWorks = [
  {
    title: 'Operations Dashboard',
    client: 'Service operations team',
    image: '/our crm.jpg',
    problem:
      "The client's teams were tracking service progress, approvals, and follow-ups across scattered spreadsheets and disconnected chat threads, causing delays and confusion.",
    solution:
      'We designed and built a centralized web application dashboard that unified all status tracking into a single, intuitive interface with role-based access.',
    outcome:
      'Cut status confusion almost entirely, made accountability visible in real time, and reduced time spent in sync meetings by 40%.',
    trustSignal:
      'A clean operational UI that improved accountability and internal handoffs.',
  },
  {
    title: 'Conversion-Focused Website Refresh',
    client: 'Growing professional services business',
    image: '/web design.jpg',
    problem:
      'The previous business website explained the company reasonably well but failed to guide visitors toward actual inquiries or consultations.',
    solution:
      'We restructured the site architecture and rewrote the copy to focus on trust, clear offers, and definitive calls-to-action that guide the user journey.',
    outcome:
      'Created a clearer lead-generation path, doubling the number of qualified inquiries through the website within the first three months.',
    trustSignal:
      'A sharper conversion flow with cleaner presentation and stronger messaging.',
  },
  {
    title: 'Automated Support Intake Workflow',
    client: 'Customer support team',
    image: '/business analytics.jpg',
    problem:
      'Routine customer questions were flooding the support team, slowing down staff response times for critical issues and leaving overall response times inconsistent.',
    solution:
      'We introduced an AI-assisted intake flow that categorized tickets and instantly handled routine requests using predefined logic.',
    outcome:
      'Allowed the team to handle routine requests instantly and escalated complex cases accurately, improving overall response speed by 60%.',
    trustSignal:
      'Automation and interface clarity that improved support speed without more headcount.',
  },
]

export const clientSites = [
  {
    name: 'Ultimate Training Consultants',
    shortName: 'UTC',
    url: 'https://utc-sa.co.za/',
    category: 'Training and development website',
    summary:
      'A modern corporate website built to position a trusted training brand, highlight services clearly, and support event-driven inquiries.',
    highlight: 'Training, events, and service visibility',
    image: '/web design.jpg',
  },
  {
    name: 'Effulgent Group',
    shortName: 'EG',
    url: 'https://effulgentgroup.co.za/',
    category: 'Corporate business website',
    summary:
      'A polished business presence designed to communicate brand credibility, present services cleanly, and support professional lead generation.',
    highlight: 'Corporate presentation and trust-building',
    image: '/business insight.jpg',
  },
  {
    name: 'Nkhosinathi',
    shortName: 'NK',
    url: 'http://nkhosinathi.com/',
    category: 'Personal brand website',
    summary:
      'A focused profile-style website created to give the brand a stronger online presence and a more direct way to present its story and work.',
    highlight: 'Personal branding and online presence',
    image: '/creatives desk.jpg',
  },
  {
    name: 'Giant Rock Global',
    shortName: 'GR',
    url: 'https://giant-rock-global.com/',
    category: 'Engineering and mining supply website',
    summary:
      'A high-trust business website built for an engineering and mining supplier, with clear service presentation, company credibility, and quote-focused calls to action.',
    highlight: 'Industrial services and quote generation',
    image: '/NETWORK ROOM.jpg',
  },
  {
    name: 'Straight Edge Construction',
    shortName: 'SE',
    url: 'https://straightedge.co.zm/',
    category: 'Construction company website',
    summary:
      'A bold construction website structured to showcase services, reinforce credibility, and turn project interest into direct contact.',
    highlight: 'Construction portfolio and inquiry flow',
    image: '/web desgn.jpg',
  },
]

export const industries = [
  {
    title: 'Healthcare and Pharmacies',
    text: 'Patient-facing operations need reliability, auditability, and simple staff workflows.',
  },
  {
    title: 'Retail and Distribution',
    text: 'Inventory visibility, movement tracking, and faster service directly affect revenue.',
  },
  {
    title: 'Professional Services',
    text: 'Client communication, delivery tracking, and lead management all benefit from cleaner systems.',
  },
  {
    title: 'SMEs and Growing Teams',
    text: 'Businesses scaling quickly need tools that remove admin drag without adding complexity.',
  },
]

export const blogPosts = [
  {
    title: 'Why your business needs a system',
    excerpt:
      'Clear systems reduce chaos, protect team time, and make growth repeatable instead of reactive.',
    meta: 'Systems - 4 min read',
  },
  {
    title: 'How AI can help your business',
    excerpt:
      'From support automation to faster decisions, AI helps teams move faster without adding headcount.',
    meta: 'AI Strategy - 5 min read',
  },
  {
    title: 'Common mistakes businesses make online',
    excerpt:
      'Weak messaging, slow pages, and unclear calls-to-action are the silent killers of conversion.',
    meta: 'Digital Presence - 6 min read',
  },
]

export const processSteps = [
  {
    title: 'Discovery',
    text: 'We understand your business, your users, and your goals before recommending the right approach.',
  },
  {
    title: 'Planning',
    text: 'We design the right solution strategy, scope, and delivery path around the outcome you need.',
  },
  {
    title: 'Development',
    text: 'We build your system or platform with a focus on quality, clarity, and business usefulness.',
  },
  {
    title: 'Deployment',
    text: 'We launch, refine, and support your solution so it performs well in real-world use.',
  },
]

export const principles = [
  'Lead with business outcomes, not technical noise.',
  'Design every section around one clear visitor decision.',
  'Use automation and AI where they remove friction, not where they add novelty.',
  'Build scalable foundations so the first version can evolve cleanly.',
]
