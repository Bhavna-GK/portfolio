// ✏️ Edit ONLY this file to update your portfolio content.

export const profile = {
  name: 'Bhavana GK',
  title: 'Senior Full Stack Developer · Tech Lead',
  tagline:
    'I design and build enterprise web platforms with Java, Spring Boot and React — 9+ years across retail, consumer tech, automotive, logistics, travel and edtech. AWS certified, and focused on AI-assisted engineering.',
  location: 'Bengaluru, India',
  email: 'hello@bhavanagk.dev',
  github: 'https://github.com/Bhavna-GK',
  linkedin: 'https://www.linkedin.com/in/gkbabybhavana',
  resume: '/resume.pdf', // put your resume PDF in the /public folder with this name
}

export const about = [
  'I’m a senior full stack engineer and technical lead with 9+ years of experience building enterprise-grade applications for global brands across retail, consumer technology, automotive, logistics, travel and edtech.',
  'My core stack is Java, Spring Boot and microservices on the backend, React and TypeScript on the frontend, and AWS in the cloud. I enjoy owning features end to end — architecture, APIs, data, UI, testing and CI/CD — and mentoring the engineers around me.',
  'Lately I’ve been focused on AI-assisted software engineering with Claude Code, Windsurf and GitHub Copilot: using AI to speed up code exploration, implementation, debugging and test development, while keeping a firm hand on code quality.',
]

export const highlights = [
  { value: '9+', label: 'years in enterprise engineering' },
  { value: '40%', label: 'faster platform performance (Mercedes-Benz R&D)' },
  { value: '99.9%', label: 'uptime on AWS for an e-learning platform' },
  { value: '30%', label: 'shorter deployment cycles via CI/CD automation' },
]

export const experience = [
  {
    company: 'PwC (Price Waterhouse Coopers)',
    role: 'Senior Associate',
    period: 'Aug 2026 – Present',
    client: 'Client: Lowe’s — enterprise messaging, email and core services',
    points: [
      'Built and enhanced Java / Spring Boot microservices across messaging, email services and consumer processing in a distributed architecture.',
      'Improved email-service workflows for migrated and non-migrated data, fixing data consistency and audit-timestamp issues with MongoDB data-fix scripts.',
      'Used AI-assisted development (Claude Code, Windsurf, GitHub Copilot) to accelerate codebase exploration, debugging and test development.',
    ],
  },
  {
    company: 'Tata Consultancy Services',
    role: 'Assistant Consultant',
    period: 'Dec 2024 – Aug 2026',
    client: 'Client: Apple — Customer Discovery platforms',
    points: [
      'Led front-end architecture and integration with React, TypeScript, Node.js and Spring Boot for high-traffic, multichannel retail flows.',
      'Engineered REST APIs and Node integration services with sub-200ms response times under heavy global traffic.',
      'Built an AI chatbot for the Wireless division that improved issue-resolution accuracy by 35%; mentored engineers and enforced TypeScript and testing standards.',
    ],
  },
  {
    company: 'Kyndryl',
    role: 'Technical Team Lead',
    period: 'Mar 2024 – Dec 2024',
    client: 'Client: Mercedes-Benz R&D India',
    points: [
      'Led architecture and end-to-end development of ProTerm, a large-scale engineering workflow automation platform (React/Redux, Java, Spring Boot, Node.js, AWS Lambda).',
      'Improved system performance by 40% and cut manual engineering tasks by 60% through workflow automation and role-based access control (Spring Security + AWS IAM).',
    ],
  },
  {
    company: 'Fujitsu',
    role: 'Senior Application Developer',
    period: 'Sep 2022 – Feb 2024',
    client: 'Client: UK Post Office — digital transformation across 11,500+ branches',
    points: [
      'Led full-stack modernization of legacy monoliths into React + Node.js + Spring Boot microservices.',
      'Integrated the CyberSource payment gateway and branch transaction services, increasing transaction throughput by 25%.',
      'Cut infrastructure costs by 20% with AWS Lambda, API Gateway, S3 and RDS; recognised as “Most Valuable Player” for resolving critical production defects.',
    ],
  },
  {
    company: 'Teamware Solutions',
    role: 'Java Developer',
    period: 'Feb 2022 – Sep 2022',
    client: 'Client: Flight Centre Travel Group, Australia',
    points: [
      'Built Spring Boot microservices with OAuth2 security for high-traffic booking and travel-management workflows.',
      'Improved deployment efficiency by 30% by automating CI/CD with Bamboo and AWS.',
    ],
  },
  {
    company: 'WhiteHat Jr (Byju’s Future School)',
    role: 'Full Stack Developer',
    period: 'Mar 2019 – Oct 2021',
    client: 'Edtech — online learning platform',
    points: [
      'Led full-stack development of a learning management system with React, Java, Spring MVC and Node.js.',
      'Built backend workflows for learner progress tracking, scoring and badges; added Spring Actuator monitoring for better observability.',
      'Achieved 99.9% uptime with cost-efficient scaling on AWS Lambda, EC2 and API Gateway.',
    ],
  },
  {
    company: 'Freelance',
    role: 'Software Developer',
    period: 'Mar 2017 – Dec 2018',
    client: 'E-commerce platform for a fashion boutique',
    points: [
      'Designed and delivered the complete e-commerce platform — catalogue, checkout, orders and an admin dashboard — using Java, Spring MVC, AngularJS and AWS.',
    ],
  },
  {
    company: 'Tech Mahindra',
    role: 'Software Engineer',
    period: 'Jul 2015 – Jan 2017',
    client: 'Clients: 2degrees (NZ), BT Group (UK) — telecom',
    points: [
      'Developed Java, Spring MVC and Hibernate modules for telecom provisioning and billing systems serving millions of subscribers.',
      'Built REST integrations with legacy systems, reducing deployment turnaround by 15%.',
    ],
  },
]

export const projects = [
  {
    name: 'Travel Search & Booking Engine',
    domain: 'Travel',
    status: 'Code on GitHub',
    summary:
      'Flight and hotel search with Redis caching, plus a booking flow with idempotency keys and inventory locking to prevent double booking.',
    stack: ['Spring Boot', 'React', 'PostgreSQL', 'Redis', 'Resilience4j', 'Docker'],
    demo: '', // e.g. https://travel.bhavanagk.dev
    code: 'https://github.com/Bhavna-GK/travel-booking-engine', // GitHub repo link
  },
  {
    name: 'Retail Order & Inventory Platform',
    domain: 'Retail',
    status: 'Planned',
    summary:
      'Event-driven microservices for catalogue, cart, orders and stock reservation using the saga pattern, with a React admin dashboard.',
    stack: ['Spring Boot', 'Kafka', 'React', 'PostgreSQL', 'Testcontainers'],
    demo: '',
    code: '',
  },
  {
    name: 'Parcel Tracking & Branch Transactions',
    domain: 'Logistics',
    status: 'Planned',
    summary:
      'Parcel lifecycle with an event-sourced audit trail, live tracking over WebSockets and end-of-day reconciliation batch jobs.',
    stack: ['Spring Boot', 'Spring Batch', 'WebSockets', 'React', 'PostgreSQL'],
    demo: '',
    code: '',
  },
]

export const skills = {
  Languages: ['Java (8–21)', 'JavaScript', 'TypeScript', 'SQL', 'Python'],
  Backend: ['Spring Boot 3', 'Spring MVC', 'Spring Security', 'Hibernate / JPA', 'Node.js', 'Express'],
  Frontend: ['React', 'Redux', 'TypeScript', 'HTML / CSS', 'Tailwind'],
  'Cloud & DevOps': ['AWS (Lambda, API Gateway, EC2, S3, IAM)', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'GitHub Actions'],
  'Architecture': ['Microservices', 'REST APIs', 'Event-driven systems', 'OAuth2 / JWT', 'CI/CD'],
  'Data': ['PostgreSQL', 'MySQL', 'Oracle', 'MongoDB'],
  'AI-Assisted Engineering': ['Claude Code', 'Claude', 'Windsurf', 'GitHub Copilot'],
}

export const certifications = [
  { name: 'Claude Certified Architect – Professional', issuer: 'Anthropic', year: '2026' },
  { name: 'Claude Certified Architect – Foundations', issuer: 'Anthropic', year: '2026' },
  { name: 'AWS Certified Developer – Associate', issuer: 'Amazon Web Services', year: '2025' },
  { name: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services', year: '2024' },
]

export const education = [
  { degree: 'Master’s in Computer Science and Engineering', school: 'JNTU Anantapur', years: '2021 – 2023' },
  { degree: 'Bachelor’s in Mechanical Engineering', school: 'JNTU Anantapur', years: '2011 – 2015' },
]
