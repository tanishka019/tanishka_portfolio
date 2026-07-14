// src/data/projects.js

export const projects = [
  {
    id: 1,
    title: 'Luminary — Finance App',
    subtitle: 'iOS Banking Redesign',
    category: 'UI/UX Design',
    year: '2024',
    tags: ['Figma', 'iOS', 'Finance', 'User Research'],
    color: '#6C63FF',
    gradient: 'from-[#6C63FF] to-[#8B5CF6]',
    description:
      'A complete redesign of a legacy banking application focused on clarity, trust, and reducing cognitive load for everyday financial management.',
    thumbnail: null, // Will use gradient placeholder
    liveUrl: '#',
    githubUrl: '#',
    caseStudyUrl: '#',
    featured: true,
    size: 'large',
    problem:
      'Users reported feeling overwhelmed by the cluttered interface, leading to a 34% drop-off in the primary task of sending money. The old design had 12+ steps for a simple transaction.',
    research:
      'Conducted 15 user interviews, 3 rounds of usability testing, competitive analysis of 8 banking apps, and a card-sorting exercise with 40 participants to define information architecture.',
    wireframes:
      'Created 60+ low-fidelity wireframes exploring 4 distinct navigation paradigms. Ran 2 rounds of guerrilla testing to validate the final direction.',
    finalDesign:
      'A clean, gesture-driven interface with a persistent bottom tab bar, progressive disclosure of complex data, and a money transfer flow reduced to 3 steps.',
    technologies: ['Figma', 'Principle', 'Maze', 'Optimal Workshop'],
    challenges:
      'Balancing regulatory compliance requirements with a frictionless user experience. Solved by collaborating closely with the compliance team to find creative compromises.',
    outcome:
      'Task completion rate increased by 67%. User satisfaction score went from 3.1 to 4.7/5. Time-on-task reduced by 48%. The redesign shipped to 2M+ users.',
  },
  {
    id: 2,
    title: 'Verdant — Sustainability Platform',
    subtitle: 'Web App & Design System',
    category: 'Product Design',
    year: '2024',
    tags: ['React', 'Design System', 'Data Viz', 'Figma'],
    color: '#10B981',
    gradient: 'from-[#10B981] to-[#059669]',
    description:
      'End-to-end product design for a B2B sustainability tracking platform, including a comprehensive design system with 200+ components.',
    thumbnail: null,
    liveUrl: '#',
    githubUrl: '#',
    caseStudyUrl: '#',
    featured: true,
    size: 'medium',
    problem:
      'Enterprise clients needed a unified way to track, visualize, and report on their carbon footprint across hundreds of data sources.',
    research:
      'Stakeholder interviews with sustainability officers, workflow observation sessions, and analysis of existing spreadsheet-based workflows.',
    wireframes:
      'Built a component-driven wireframe system that allowed rapid iteration across 40+ screens.',
    finalDesign:
      'A data-rich dashboard with custom chart components, an AI-powered insights panel, and automated PDF report generation.',
    technologies: ['Figma', 'React', 'D3.js', 'Storybook'],
    challenges:
      'Designing for data complexity without overwhelming users. Used progressive disclosure and contextual tooltips extensively.',
    outcome:
      'Reduced report generation time from 8 hours to 12 minutes. Adopted by 150+ enterprise clients in the first quarter.',
  },
  {
    id: 3,
    title: 'Muse — Creative Workspace',
    subtitle: 'Desktop App for Creatives',
    category: 'UX Design',
    year: '2023',
    tags: ['macOS', 'Electron', 'Design Tool', 'AI'],
    color: '#F59E0B',
    gradient: 'from-[#F59E0B] to-[#EF4444]',
    description:
      'A spatial canvas tool for creative professionals that blends mood boarding, project management, and AI-assisted ideation in one fluid workspace.',
    thumbnail: null,
    liveUrl: '#',
    githubUrl: '#',
    caseStudyUrl: '#',
    featured: true,
    size: 'medium',
    problem:
      'Creative professionals were juggling 6+ tools to manage their creative process — from inspiration to deliverable.',
    research:
      'Diary studies with 20 designers over 2 weeks, shadowing sessions, and a survey of 200+ freelance creatives.',
    wireframes:
      'Extensive prototyping in Figma with interactive spatial canvas simulations.',
    finalDesign:
      'An infinite canvas with smart containers, AI image generation integration, and a fluid timeline view.',
    technologies: ['Figma', 'Framer', 'OpenAI API'],
    challenges:
      'Designing a powerful yet intuitive spatial interface that did not overwhelm new users.',
    outcome:
      'Waitlist of 12,000+ users before launch. Featured in Product Hunt #1 of the day.',
  },
  {
    id: 4,
    title: 'Orbit — HR Dashboard',
    subtitle: 'SaaS Platform Redesign',
    category: 'UI Design',
    year: '2023',
    tags: ['SaaS', 'Dashboard', 'HR Tech', 'Figma'],
    color: '#EC4899',
    gradient: 'from-[#EC4899] to-[#8B5CF6]',
    description:
      'A complete overhaul of an enterprise HR platform serving 500+ companies, with a focus on manager efficiency and employee engagement.',
    thumbnail: null,
    liveUrl: '#',
    githubUrl: '#',
    caseStudyUrl: '#',
    featured: false,
    size: 'small',
    problem:
      'Managers spent an average of 3 hours per week on administrative HR tasks due to a fragmented, counter-intuitive interface.',
    research:
      'Heuristic evaluation, task analysis, and 25 manager interviews across different company sizes.',
    wireframes:
      'Rapid prototyping with weekly stakeholder reviews to align on direction.',
    finalDesign:
      'A role-based dashboard with contextual actions, a unified inbox, and one-click approval workflows.',
    technologies: ['Figma', 'Adobe XD', 'UserTesting.com'],
    challenges:
      'Accommodating extremely diverse user roles — from HR admins to individual contributors — without creating separate products.',
    outcome:
      'Manager time on HR tasks reduced by 70%. Employee NPS increased from 28 to 54.',
  },
];
