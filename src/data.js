// ✏️ Edit ONLY this file to update your portfolio content.
// Lines marked TODO need your real details from your resume.

export const profile = {
  name: 'Bhavana GK',
  title: 'Senior Full Stack Developer · Tech Lead',
  tagline:
    'I design and build enterprise web platforms with Java, Spring Boot and React — 9+ years across retail, automotive, travel, logistics and edtech.',
  location: 'Bengaluru, India',
  email: 'hello@bhavanagk.dev',
  github: 'https://github.com/YOUR-USERNAME', // TODO
  linkedin: 'https://www.linkedin.com/in/YOUR-PROFILE', // TODO
  resume: '/resume.pdf', // put your resume PDF in the /public folder with this name
}

export const about = [
  'I am a senior full stack engineer and technical lead with 9+ years of experience delivering large-scale systems for global enterprises.',
  'My core stack is Java, Spring Boot and microservices on the backend, and React on the frontend. I enjoy owning features end to end — from API and data design to UI, testing, CI/CD and production support — and mentoring the engineers around me.',
]

// Describe clients generically if your contracts or employer policy require it.
export const experience = [
  {
    company: 'PwC (Price Waterhouse Coopers)',
    role: 'Senior Associate',
    period: 'Aug 2026 – Present',
    client: 'Retail — Fortune 500 home-improvement retailer',
    points: [
      'TODO: one-line impact statement with a number (e.g. reduced X by Y%).',
      'TODO: technologies / responsibility.',
    ],
  },
  {
    company: 'TCS',
    role: 'TODO: Role',
    period: 'TODO: Start – End',
    client: 'Consumer technology — global tech company',
    points: ['TODO: impact statement.', 'TODO: technologies / responsibility.'],
  },
  {
    company: 'Kyndryl',
    role: 'TODO: Role',
    period: 'TODO: Start – End',
    client: 'Automotive R&D',
    points: ['TODO: impact statement.', 'TODO: technologies / responsibility.'],
  },
  {
    company: 'Fujitsu',
    role: 'TODO: Role',
    period: 'TODO: Start – End',
    client: 'UK postal & retail services',
    points: ['TODO: impact statement.', 'TODO: technologies / responsibility.'],
  },
  {
    company: 'Teamware',
    role: 'TODO: Role',
    period: 'TODO: Start – End',
    client: 'Travel — global travel retailer',
    points: ['TODO: impact statement.', 'TODO: technologies / responsibility.'],
  },
  {
    company: 'WhiteHat Jr',
    role: 'TODO: Role',
    period: 'TODO: Start – End',
    client: 'Edtech — live online classes',
    points: ['TODO: impact statement.'],
  },
  {
    company: 'Tech Mahindra',
    role: 'TODO: Role',
    period: 'TODO: Start – End',
    client: '',
    points: ['TODO: impact statement.'],
  },
]

export const projects = [
  {
    name: 'Travel Search & Booking Engine',
    domain: 'Travel',
    status: 'In progress',
    summary:
      'Flight and hotel search with Redis caching, plus a booking flow with idempotency keys and inventory locking to prevent double booking.',
    stack: ['Spring Boot', 'React', 'PostgreSQL', 'Redis', 'Resilience4j', 'Docker'],
    demo: '', // e.g. https://travel.bhavanagk.dev
    code: '', // GitHub repo link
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
  Backend: ['Java', 'Spring Boot', 'Spring Security', 'Microservices', 'REST APIs', 'JPA / Hibernate'],
  Frontend: ['React', 'JavaScript / TypeScript', 'Redux', 'HTML / CSS', 'Tailwind'],
  'Data & Messaging': ['PostgreSQL', 'MySQL', 'Redis', 'Kafka'],
  'Cloud & DevOps': ['Docker', 'CI/CD', 'GitHub Actions', 'Jenkins'],
  Practices: ['System design', 'Code reviews', 'Mentoring', 'Agile / Scrum', 'TDD'],
}
