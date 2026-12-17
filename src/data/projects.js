// src/data/projects.js

export const projects = [
  {
    id: 1,
    title: 'Nirankur — Bachpan',
    subtitle: 'Preschool & Nursery Web Platform',
    category: 'Full-Stack Web',
    year: '2026',
    status: 'Completed',
    tags: ['React', 'Supabase', 'Tailwind CSS', 'Framer Motion'],
    color: '#10B981',
    mcIcon: 'emerald',
    mcAccent: '#5CDB6F',
    mcGlow: 'rgba(92, 219, 111, 0.28)',
    mcDepth: 'Y = -18',
    mcBiome: 'Lush Surface Cave',
    mcRarity: 'COMPLETED',
    mcItemName: 'Emerald Sprout',
    mcOutcomeStat: 'Live · nirankur.in',
    mcPreviewLine: 'Interactive Rainbow Hero · Media Gallery · Admissions CMS',
    previewImage: '/previews/nirankur.png',
    embeddable: true,
    liveUrl: 'https://www.nirankur.in/',
    githubUrl: 'https://github.com/tanishka019/Bachpan',
    description:
      'A playful preschool and nursery web platform featuring animated storybook visuals, dynamic Supabase media galleries, enrollment lead capture, and a PIN-protected admin portal.',
    problem:
      'Nirankur The Foundation Stage needed an approachable, mobile-friendly web presence for parents to explore age-group programs, browse campus media, and submit admissions inquiries.',
    research:
      'Structured the site around the parent discovery flow: quick program overviews (Playgroup, Nursery, LKG/UKG), interactive campus gallery filtering, location guidance, and an always-accessible enrollment modal.',
    wireframes:
      'Mapped a storybook-inspired homepage with an animated SVG rainbow hero arc, dedicated /gallery route, and a private PIN-protected admin route for staff updates.',
    finalDesign:
      'Built with React 19, Vite, Tailwind CSS, Framer Motion, and Supabase (gallery_items table, gallery-media storage bucket, and admissions_leads tracking with RLS policies).',
    technologies: ['React 19', 'Vite', 'Tailwind CSS', 'Supabase', 'Framer Motion', 'React Router'],
    challenges:
      'Aligning the responsive SVG rainbow geometry cleanly across viewport sizes while supporting image and video uploads with category filtering in the admin desk.',
    outcome:
      'Delivered a complete preschool website backed by Supabase storage and database workflows for gallery management and enrollment leads.',
  },
  {
    id: 2,
    title: 'Parmar Properties',
    subtitle: 'Real Estate Listing & Admin CMS',
    category: 'Full-Stack Web',
    year: '2026',
    status: 'Completed',
    tags: ['Next.js', 'Supabase', 'TypeScript', 'Tailwind CSS'],
    color: '#44DFFF',
    mcIcon: 'diamond',
    mcAccent: '#44DFFF',
    mcGlow: 'rgba(68, 223, 255, 0.28)',
    mcDepth: 'Y = -32',
    mcBiome: 'Crystal Quarry',
    mcRarity: 'LIVE BUILD',
    mcItemName: 'Diamond Blueprint',
    mcOutcomeStat: 'Live · parmarproperties.in',
    mcPreviewLine: 'Property Discovery · Map Views · Staff Admin CMS',
    previewImage: '/previews/parmar.png',
    embeddable: false,
    liveUrl: 'https://www.parmarproperties.in/listing/properties',
    githubUrl: 'https://github.com/Sayli-02/Parmar-properties-listing2',
    description:
      'A full-stack property listing website built from scratch during internship — unifying the public buyer experience and protected staff admin CMS on Next.js and Supabase.',
    problem:
      'Parmar Properties needed a dedicated listing platform built from scratch so buyers could explore properties and locations while staff managed inventory and enquiries cleanly.',
    research:
      'Aligned public buyer needs (property search, location insights, map views, enquiry forms, and campaign landing pages) with internal CMS workflows under one codebase.',
    wireframes:
      'Structured Next.js App Router route groups separating public (site) pages from protected (admin) CMS routes guarded by auth proxy middleware.',
    finalDesign:
      'Developed with Next.js 16, React 19, TypeScript, Tailwind CSS 4, Leaflet maps, Recharts analytics, Zustand, Zod validation, and Supabase SSR/database migrations.',
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase', 'Tailwind CSS 4', 'Leaflet'],
    challenges:
      'Coordinating shared Supabase schemas and SSR auth boundaries between public property views and the protected /admin management portal.',
    outcome:
      'Built and shipped the full-stack property listing website and staff admin CMS live at parmarproperties.in during a 2-month internship (Sept 2026 — Nov 2026).',
  },
  {
    id: 3,
    title: 'AarogyaDrishti AI',
    subtitle: 'Comorbidity Risk Screening',
    category: 'AI / Healthcare',
    year: 'Ongoing',
    status: 'Ongoing',
    tags: ['Python', 'XGBoost', 'TreeSHAP', 'Streamlit'],
    color: '#FFAC1C',
    mcIcon: 'book',
    mcAccent: '#FFAC1C',
    mcGlow: 'rgba(255, 172, 28, 0.28)',
    mcDepth: 'Y = -48',
    mcBiome: 'Amber Research Vault',
    mcRarity: 'ONGOING',
    mcItemName: 'Amber Codex',
    mcOutcomeStat: 'Ongoing · Chained XGBoost',
    mcPreviewLine: 'Risk Chaining · TreeSHAP Explainability · Lab Report Pre-fill',
    liveUrl: null,
    githubUrl: 'https://github.com/adishshah29-eng/Aarogyadrishti-AI',
    description:
      'Ongoing AI clinical screening tool that chains XGBoost models across Diabetes, CKD, Heart Disease, and Hypertension to compute a calibrated Comorbidity Risk Index with TreeSHAP explanations.',
    problem:
      'Conventional medical ML models predict diseases in isolation, overlooking how metabolic and kidney risks compound cardiovascular and hypertension risk.',
    research:
      'Grounded in NHANES (2017–18, 2021–23) and Framingham Heart Study cohorts using Platt calibration, monotonic clinical constraints, and external validation without synthetic SMOTE rows.',
    wireframes:
      'Designed a patient-first summary view alongside a Doctor view featuring per-condition TreeSHAP attributions, a real-time What-If simulator, and optional lab-report upload pre-fill.',
    finalDesign:
      'Chains upstream Diabetes and CKD XGBoost probabilities into downstream Heart Disease and Hypertension models, surfaced in a Streamlit + Plotly clinical dashboard.',
    technologies: ['Python', 'XGBoost', 'TreeSHAP', 'Streamlit', 'Plotly', 'Gemini API'],
    challenges:
      'Enforcing monotonic clinical behavior to avoid survey confounding artifacts while keeping missing checkup inputs native and transparent.',
    outcome:
      'Ongoing development; achieves 0.861 test AUC for Diabetes, 0.805 for CKD (NHANES external validation), 0.801 for Hypertension, and 0.695 for 10-year Heart Disease.',
  },
  {
    id: 4,
    title: 'PhotoIQ (PhotoQ)',
    subtitle: 'ML & CV Photo Library Manager',
    category: 'ML / Mobile',
    year: 'Ongoing',
    status: 'Ongoing',
    tags: ['FastAPI', 'PyTorch', 'OpenCLIP', 'React'],
    color: '#FF4444',
    mcIcon: 'redstone',
    mcAccent: '#FF4444',
    mcGlow: 'rgba(255, 68, 68, 0.28)',
    mcDepth: 'Y = -58',
    mcBiome: 'Deepslate Core',
    mcRarity: 'ONGOING',
    mcItemName: 'Redstone Lens',
    mcOutcomeStat: 'Ongoing · Mobile + CV',
    mcPreviewLine: 'CLIP + FAISS Search · Blur/Duplicate Cleanup · PII Redaction',
    liveUrl: null,
    githubUrl: 'https://github.com/tanishka019/photoq',
    description:
      'Ongoing end-to-end ML and computer vision photo manager combining a Capacitor React mobile client with FastAPI, PyTorch, OpenCLIP semantic search, and automated cleanup scoring.',
    problem:
      'Mobile photo galleries quickly accumulate near-duplicates, blurry captures, and unindexed screenshots without semantic search or privacy-aware organization.',
    research:
      'Paired native Android Capacitor media sync with an automated multi-stage Python CV pipeline covering image quality, perceptual hashing, OCR, embeddings, and clustering.',
    wireframes:
      'Structured a mobile-first 5-tab interface (Library, Search, Albums, Cleanup, Privacy) featuring undoable cleanup actions and live pipeline progress tracking.',
    finalDesign:
      'Uses React, TypeScript, Tailwind CSS, and Capacitor on mobile, connected to FastAPI, PostgreSQL 16, PyTorch (MobileNetV3), OpenCV, OpenCLIP (ViT-B-32), FAISS, Scikit-learn, and EasyOCR.',
    technologies: ['React', 'TypeScript', 'Capacitor', 'FastAPI', 'PostgreSQL', 'PyTorch', 'OpenCLIP', 'FAISS'],
    challenges:
      'Coordinating multi-model vision inference—blur/exposure checks, pHash/ORB deduplication, FAISS vector search, DBSCAN clustering, and face/PII redaction—behind responsive APIs.',
    outcome:
      'Ongoing development across mobile gallery sync, backend CV inference pipelines, and evaluation benchmarks.',
  },
];
