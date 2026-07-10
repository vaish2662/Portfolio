// ─────────────────────────────────────────────────────────────
// EDIT ME — every piece of text on the site is pulled from here.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Vaishnavi Padwal',
  role: 'Frontend Developer',
  tagline: 'I build responsive, high-performance web apps with Vue.js, Nuxt.js, React and Angular — and use AI coding agents like Claude Code to ship faster without cutting corners.',
  location: 'Pune, India',
  email: 'vaishnavipadwal1999@gmail.com',
  phone: '+91 8856976621',
  resumeUrl: '/resume.pdf',
  socials: [
    { label: 'Email', url: 'mailto:vaishnavipadwal1999@gmail.com' },
    { label: 'Call', url: 'tel:+918856976621' }
  ],
  availability: 'Open to new roles'
}

// Shown as "open editor tabs" in the nav / hero — order matters.
export const stacks = [
  { id: 'vue', label: 'Vue.vue', color: 'var(--vue)', level: 'Specialist', years: 2.9 },
  { id: 'nuxt', label: 'Nuxt.vue', color: 'var(--nuxt)', level: 'Advanced', years: 2 },
  { id: 'angular', label: 'Angular.ts', color: 'var(--angular)', level: 'Advanced', years: 2 },
  { id: 'react', label: 'React.jsx', color: 'var(--react)', level: 'Proficient', years: 1 },
  { id: 'claude', label: 'Claude.md', color: 'var(--claude)', level: 'Daily driver', years: 1 }
]

export const about = {
  paragraphs: [
    'I\'m a frontend developer with 2.9+ years of experience building responsive, high-performance web applications using Vue.js, Nuxt.js, React and Angular — with a particular depth in the Vue ecosystem.',
    'I\'m comfortable owning component-based architecture and state management (Vuex, Pinia) end to end, and I care about translating UI/UX designs into clean, reusable code rather than one-off implementations.',
    'AI-assisted development is part of how I work day to day — I integrate tools like Claude Code and GitHub Copilot into my workflow to accelerate coding, automate repetitive tasks, speed up debugging, and hit delivery timelines without sacrificing code quality.'
  ],
  stats: [
    { value: '2.9+', label: 'years of experience' },
    { value: '4', label: 'frameworks — Vue, Nuxt, Angular, React' },
    { value: '4+', label: 'production apps shipped' },
    { value: '3', label: 'companies, enterprise to e-commerce' }
  ]
}

export const skills = {
  frameworks: [
    { name: 'Vue.js (Vuex, Pinia)', tag: 'vue' },
    { name: 'Nuxt.js (SSR)', tag: 'nuxt' },
    { name: 'Angular (routing, forms)', tag: 'angular' },
    { name: 'React.js', tag: 'react' }
  ],
  core: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'Responsive Web Design', 'RESTful API Integration', 'Git / GitHub'],
  agentic: [
    'Claude Code for accelerating coding & debugging',
    'GitHub Copilot in daily development workflow',
    'Automating repetitive tasks with AI agents',
    'Using AI tooling to hit delivery timelines without sacrificing code quality'
  ]
}

export const projects = [
  {
    id: 'proj-1',
    name: 'Tax Return Filing Platform',
    stack: 'angular',
    year: '2025',
    summary: 'Enterprise-level Angular application with complex, form-driven workflows, role-based access control (RBAC) across modules, and thorough routing and form validation.',
    tags: ['Angular', 'RBAC', 'Form Validation'],
    link: '#'
  },
  {
    id: 'proj-2',
    name: 'Enterprise Web Suite (4+ apps)',
    stack: 'nuxt',
    year: '2025',
    summary: 'Built and maintained multiple responsive, high-performance apps across Angular and Vue.js/Nuxt.js, including reusable component libraries and Nuxt.js server-side rendering (SSR).',
    tags: ['Nuxt 3', 'SSR', 'Vue.js', 'Reusable Components'],
    link: '#'
  },
  {
    id: 'proj-3',
    name: 'Customer & Supplier Portals',
    stack: 'vue',
    year: '2024',
    summary: 'Core e-commerce features for ZapInventory/FFInventory — customer and supplier portals, API-driven inventory requests, and sales/purchase order modules with third-party payment integration.',
    tags: ['Vue.js', 'REST APIs', 'Payments'],
    link: '#'
  },
  {
    id: 'proj-4',
    name: 'Toll Management Dashboards',
    stack: 'vue',
    year: '2023',
    summary: 'Dynamic dashboards analyzing monthly vehicle counts by type and visualizing payment methods (cash, FASTag), built with Vue.js, Vuex and Pinia, mobile-first and cross-browser compatible.',
    tags: ['Vue.js', 'Vuex', 'Pinia', 'Data Viz'],
    link: '#'
  }
]

export const experience = [
  {
    role: 'Software Developer',
    company: 'Predikly',
    period: 'Jul 2025 — Present',
    points: [
      'Developed and maintained 4+ responsive, high-performance web apps across Angular and Vue.js/Nuxt.js, including a tax return filing platform, with reusable components and complex form-driven workflows.',
      'Implemented role-based access control (RBAC) across modules, plus Nuxt.js SSR and Angular routing and form validation.',
      'Integrated AI coding agents (Claude Code, GitHub Copilot) into the workflow to accelerate coding, automate repetitive tasks, speed up debugging, and improve delivery timelines.'
    ]
  },
  {
    role: 'Frontend Developer (Vue.js Specialist)',
    company: 'ZapInventory / FFInventory',
    period: 'Oct 2023 — Nov 2024',
    points: [
      'Built and enhanced core features for an e-commerce platform, including customer and supplier portals, with API-driven supplier inventories.',
      'Developed and integrated sales order and purchase order modules, incorporating third-party payment APIs for secure transactions.'
    ]
  },
  {
    role: 'Software Associate',
    company: 'Trecent System',
    period: 'Mar 2023 — Sep 2023',
    points: [
      'Developed and maintained responsive front-end pages for a toll management system, including login, signup and role creation.',
      'Built dynamic dashboards to analyze monthly vehicle counts by type and visualize payment methods, using Vue.js with Vuex and Pinia.',
      'Delivered interactive, high-performance UIs with mobile-first design and cross-browser compatibility.'
    ]
  }
]

export const education = [
  { degree: 'PG Diploma in IoT', school: 'College of Engineering, Pune', period: 'Aug 2021 — Jul 2022' },
  { degree: 'B.E. in Computer Engineering', school: 'Zeal College of Engineering & Research, Pune', period: 'Aug 2017 — Jun 2021' }
]

export const contact = {
  heading: 'Let\'s build something.',
  sub: 'Open to frontend developer roles — especially teams working across Vue/Nuxt and exploring agentic development.',
}
