/**
 * Centralized portfolio data.
 * Optimized for international clients, founders, and business owners.
 */

import learnproofImg from "../assets/learnproof-ai.jpg";
import momoMagicImg from "../assets/momo-magic.jpg";
import spitconnectImg from "../assets/spitconnect.jpg";
import sharmaGroupImg from "../assets/sharma-group-realty.jpg";
import avishkarPortraitImg from "../assets/avishkar-portrait.jpg";

export const siteConfig = {
  name: "Avishkar Kakade",
  firstName: "AVISHKAR",
  lastName: "KAKADE",
  role: "Founder of SPITConnect · Co-founder of LearnProof AI",
  heroTagline: "Developer. Builder. Founder.",
  heroCredentials: [
    {
      title: "Founder of SPITConnect",
      url: "https://spitconnect.favmedia.in/",
      badge: "Live Platform",
    },
    {
      title: "Co-founder of LearnProof AI",
      url: "https://learnproofai.com/",
      badge: "Live Product",
    },
  ],
  portraitPhoto: avishkarPortraitImg,
  location: "Based in India · Working with clients worldwide",
  globeLocation: "Based in India · Working with clients worldwide",
  availability: "Available for select projects",
  email: "kakadeavishkar84@gmail.com",
  socials: [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/avishkar-kakade-16536124b/",
      handle: "avishkar-kakade",
    },
    {
      name: "GitHub",
      href: "https://github.com/Avishkar68",
      handle: "Avishkar68",
    },
    {
      name: "Twitter",
      href: "https://x.com/avi_68_",
      handle: "@avi_68_",
    },
  ],
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_g9cdn7a",
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_odepa2n",
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "VfirSYT9Efr3uPizV",
  },
};

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/**
 * 5 Client-friendly, benefit-oriented Services
 */
export const services = [
  {
    id: "online",
    number: "01",
    title: "Get your business online",
    description:
      "Professional websites that showcase your business, explain your services and help customers reach you.",
    examples: "Business websites, landing pages, online stores and booking websites.",
    icon: "globe",
    projectType: "Website",
  },
  {
    id: "apps",
    number: "02",
    title: "Build your own app",
    description:
      "Turn your idea into a working website, mobile app or software product.",
    examples: "Mobile applications, customer portals, dashboards and custom software.",
    icon: "layers",
    projectType: "Mobile App",
  },
  {
    id: "automation",
    number: "03",
    title: "Save time in your business",
    description:
      "Automate repetitive tasks, manage enquiries and simplify everyday operations.",
    examples: "Business management systems, automated workflows and connected tools.",
    icon: "workflow",
    projectType: "Business Automation",
  },
  {
    id: "ai",
    number: "04",
    title: "Make your business smarter",
    description:
      "Use AI to improve customer support, productivity and business processes.",
    examples: "AI assistants, document processing and intelligent business tools.",
    icon: "sparkles",
    projectType: "AI Solution",
  },
  {
    id: "partner",
    number: "05",
    title: "Need a development partner?",
    description:
      "I work with agencies and product teams that need additional development support, whether for a single project or ongoing collaboration.",
    examples: "Dedicated frontend or full-stack delivery, extra engineering bandwidth, and ongoing support.",
    icon: "handshake",
    projectType: "Agency Partnership",
  },
];

/**
 * Curated Featured Work (maximum of 6 strong, customer-focused projects)
 */
export const featuredProjects = [
  {
    id: "learnproof-ai",
    name: "LearnProof AI",
    category: "AI Learning Platform",
    badge: "Co-Founded Startup",
    description:
      "An AI-powered learning platform designed to help students learn through structured content, AI-assisted notes, quizzes and personalised learning experiences.",
    role: "Co-Founder — product development, growth and business operations.",
    image: learnproofImg,
    liveUrl: "https://learnproofai.com/",
    liveLabel: "Visit Platform",
    highlights: ["Structured Learning", "AI Notes", "Practice Quizzes"],
  },
  {
    id: "spitconnect",
    name: "SPITConnect",
    category: "Campus & Student Platform",
    badge: "Live Platform",
    status: "Live",
    description:
      "A campus platform that brings students, communities, events, opportunities and academic resources together in one place.",
    role: "Founder — platform architecture and product development.",
    image: spitconnectImg,
    liveUrl: "https://spitconnect.favmedia.in/",
    liveLabel: "Visit Website",
    highlights: ["Campus Hub", "Live Platform", "Academic Collaboration"],
  },
  {
    id: "sharma-group-realty",
    name: "Sharma Group Realty",
    category: "Real Estate Website",
    badge: "Client Project",
    description:
      "A responsive real estate digital experience built to showcase residential property listings, highlight local advisory services and generate direct client enquiries.",
    role: "Independent Developer — full design implementation and frontend build.",
    image: sharmaGroupImg,
    liveUrl: "https://sharmagrouprealty.in/",
    liveLabel: "Visit Website",
    highlights: ["Property Discovery", "Lead Capture", "Responsive Design"],
  },
  {
    id: "momo-magic",
    name: "Momo Magic",
    category: "Restaurant & Catering Website",
    badge: "Live Concept Demo",
    description:
      "A warm, appetite-driven website concept for a fast-casual momo house, featuring interactive menu exploration, table reservations and catering booking.",
    role: "Design & Frontend Development.",
    image: momoMagicImg,
    liveUrl: "https://momoweb-mu.vercel.app/",
    liveLabel: "View Live Demo",
    highlights: ["Interactive Menu", "Table Booking", "Brand Experience"],
  },
  {
    id: "favjewels-ecommerce",
    name: "FavJewels Storefront",
    category: "E-Commerce Storefront",
    badge: "Live Concept Demo",
    description:
      "A clean, distraction-free boutique jewelry e-commerce store with seamless product browsing, high-resolution imagery and a smooth shopping cart flow.",
    role: "Design & Frontend Development.",
    image:
      "https://res.cloudinary.com/dpukwl1rg/image/upload/v1753126825/b26b6554-18f5-49b1-83a6-2fd55915470c_aloppd.png",
    liveUrl: "https://favjewels.netlify.app/",
    liveLabel: "View Live Demo",
    highlights: ["E-Commerce", "Product Merchandising", "Cart Experience"],
  },
  {
    id: "saas-showcase",
    name: "SaaS Product Landing Page",
    category: "Software Landing Page",
    badge: "Live Concept Demo",
    description:
      "A high-converting SaaS marketing website structured to explain software features clearly, present transparent pricing tiers and guide visitors toward signup.",
    role: "Design & Frontend Development.",
    image:
      "https://res.cloudinary.com/dpukwl1rg/image/upload/v1753129521/32c135a1-5a14-42ff-ba34-9395651ce128_rvaonk.png",
    liveUrl: "https://purple-theme-seven.vercel.app/",
    liveLabel: "View Live Demo",
    highlights: ["SaaS Presentation", "Feature Showcase", "Conversion Focused"],
  },
];

/**
 * Secondary / More Projects Collection (viewable via clean expandable drawer/modal)
 */
export const secondaryProjects = [
  {
    id: "cafe-favachinno",
    name: "Favachinno Cafe",
    category: "Cafe & Hospitality",
    badge: "Concept Demo",
    description: "Modern editorial cafe website focused on ambience, menu discovery, and driving customer visits.",
    image:
      "https://res.cloudinary.com/dpukwl1rg/image/upload/v1753126170/0a8cb03f-6fc9-43fa-bb0d-eb43445e961f_vzlwhl.png",
    liveUrl: "https://favachinno.vercel.app/",
  },
  {
    id: "mocha-cafeteria",
    name: "Mocha Cafe",
    category: "Hospitality & Dining",
    badge: "Concept Demo",
    description: "Responsive cafeteria and snack bar website showcasing menus, operating hours, and location info.",
    image:
      "https://res.cloudinary.com/dpukwl1rg/image/upload/v1753128177/47544738-f53c-4429-9ab6-0f871030cab1_palvwi.png",
    liveUrl: "https://mocha-cafe-alpha.vercel.app/",
  },
  {
    id: "fitness-studio",
    name: "Fitness & Training Platform",
    category: "Fitness & Wellness",
    badge: "Concept Demo",
    description: "Fitness coaching website with structured training overviews, program schedules, and trial enquiries.",
    image:
      "https://res.cloudinary.com/dpukwl1rg/image/upload/v1753129020/b2dfc30f-78db-49cd-986b-618da7dd4538_ql2i9r.png",
    liveUrl: "https://gym-favmedia.vercel.app/",
  },
  {
    id: "service-business-landing",
    name: "Advisory & Consulting Business Site",
    category: "Professional Services",
    badge: "Concept Demo",
    description: "Clean service business landing page structured around authority, credibility, and direct consultation enquiries.",
    image:
      "https://res.cloudinary.com/dpukwl1rg/image/upload/v1753129939/7810c394-4301-461c-8831-d2549fbd34a0_btvdcy.png",
    liveUrl: "https://realestate-favmedia.vercel.app/",
  },
  {
    id: "groomify-showcase",
    name: "Groomify Product Showcase",
    category: "Brand Storefront",
    badge: "Concept Demo",
    description: "Editorial product presentation designed to spotlight boutique brand identity and craftsmanship.",
    image:
      "https://res.cloudinary.com/dpukwl1rg/image/upload/v1753128547/9a9fd084-1ec5-4dea-abc7-b5be2534caf0_yt6kdv.png",
    liveUrl: "https://groomify-pink.vercel.app/",
  },
  {
    id: "course-landing-page",
    name: "Online Course Landing Page",
    category: "Education & Digital Product",
    badge: "Concept Demo",
    description: "Conversion-oriented course landing page featuring module breakdowns and student enrollment forms.",
    image:
      "https://res.cloudinary.com/dpukwl1rg/image/upload/v1753127830/70d07093-f2bd-4915-97f3-864b8375f84e_c9ae8i.png",
    liveUrl: "https://courses-favmedia.vercel.app/",
  },
  {
    id: "escout",
    name: "eScout",
    category: "Search Prototype · ScrollHacks",
    badge: "Hackathon Build",
    description: "A search prototype extracting and summarizing information across websites using the MERN stack and Cheerio.",
    image: "https://i.ibb.co/LvJGmLy/escout.jpg",
    liveUrl: "https://github.com/Avishkar68/eScout",
  },
  {
    id: "todesktop-clone",
    name: "ToDesktop UI Study",
    category: "Frontend Study",
    badge: "Interface Practice",
    description: "Practice implementation exploring modern layout patterns and responsive component design.",
    image: "https://i.ibb.co/h77ykN1/todesktopclone.jpg",
    liveUrl: "https://to-desktop-frontend-clone.vercel.app/",
  },
];

/**
 * Who I Work With
 */
export const audiences = [
  {
    id: "businesses",
    title: "For business owners",
    description:
      "Need a website, an app or a better way to manage your business? I'll help you find and build the right solution.",
    cta: "Build for Your Business",
    projectType: "Website",
  },
  {
    id: "agencies",
    title: "For agencies",
    description:
      "Have more projects than your team can handle? I can work alongside your team and help deliver your clients' projects.",
    cta: "Partner on Projects",
    projectType: "Agency Partnership",
  },
  {
    id: "founders",
    title: "For founders",
    description:
      "Have an idea you want to bring to life? I can help you turn it into a working product or improve what you've already built.",
    cta: "Bring Your Idea to Life",
    projectType: "Custom Software",
  },
];

/**
 * How It Works
 */
export const processSteps = [
  {
    number: "01",
    title: "Tell me what you need",
    description:
      "We discuss your business, your idea and what you want to achieve.",
  },
  {
    number: "02",
    title: "Get a clear plan",
    description:
      "I'll explain what we can build, how long it may take and the estimated cost.",
  },
  {
    number: "03",
    title: "Watch it come to life",
    description:
      "I'll build your project while keeping you updated and collecting your feedback.",
  },
  {
    number: "04",
    title: "Ready to launch",
    description:
      "We test the solution, make the agreed improvements and prepare it for launch.",
  },
];

/**
 * About Me
 */
export const aboutContent = {
  paragraphs: [
    "I'm Avishkar, a software developer and product builder based in India.",
    "I've worked on business websites, custom software and technology products. I am the Founder of SPITConnect and Co-founder of LearnProof AI, an AI-powered education platform.",
    "Working on both the business and development sides of technology has taught me to look beyond the code and understand what a product actually needs to achieve.",
    "When you work with me, you communicate directly with the person working on your project.",
  ],
  photo: avishkarPortraitImg,
  locationLabel: "Based in India · Working Worldwide",
};

/**
 * Verified Professional Experience
 */
export const experiences = [
  {
    id: "spitconnect",
    role: "Founder",
    company: "SPITConnect",
    duration: "2024 – Present",
    type: "Platform",
    summary:
      "Built and launched a campus platform that brings students, communities, events, opportunities and academic resources together in one place.",
    details: [
      "Designed and developed the full platform architecture, community features, and event discovery.",
      "Live and accessible at spitconnect.favmedia.in as an active student and campus resource hub.",
    ],
    tags: ["Product Founder", "Platform Architecture", "Full-Stack Development"],
    liveUrl: "https://spitconnect.favmedia.in/",
  },
  {
    id: "learnproof",
    role: "Co-Founder",
    company: "LearnProof AI",
    duration: "2024 – Present",
    type: "Venture",
    summary:
      "Building an AI-powered learning platform designed to help students learn through structured content, AI notes, and practice quizzes.",
    details: [
      "Involved in product development, interface architecture, and iterative feature releases.",
      "Leading growth initiatives, student feedback loops, and daily operational execution.",
    ],
    tags: ["Product Development", "Startup Operations", "AI in Education"],
  },
  {
    id: "thenotaryapp",
    role: "Software Developer / Tech Lead",
    company: "TheNotaryApp, 91 Technologies",
    duration: "Dec 2024 – Sep 2025",
    type: "Full-Time Role",
    summary:
      "Led development for web applications and client workflows, guiding frontend architecture, REST API integration, and team coordination.",
    details: [
      "Engineered reliable React web application modules with robust state handling and API connectivity.",
      "Coordinated technical tasks and reviewed development decisions to keep project milestones on schedule.",
    ],
    tags: ["React", "Node.js", "REST APIs", "Team Leadership"],
  },
  {
    id: "independent",
    role: "Independent Software Developer",
    company: "Direct Client Engagements",
    duration: "2022 – Present",
    type: "Independent",
    summary:
      "Designing and building custom websites, web applications, and automated workflows for international businesses, agencies, and startup founders.",
    details: [
      "Working directly with clients from initial concept and scope definition through to final deployment.",
      "Delivering business websites, client portals, and tailored digital solutions with dependable ongoing support.",
    ],
    tags: ["Business Websites", "Web Applications", "Client Collaboration", "Custom Software"],
  },
];

/**
 * Verified Technical Skills (expandable section)
 */
export const techCategories = [
  {
    id: "frontend",
    index: "01",
    label: "Frontend & Interfaces",
    description: "Responsive websites, clean component systems, and smooth interactions.",
    items: [
      { name: "React", iconKey: "react" },
      { name: "Next.js", iconKey: "nextjs" },
      { name: "JavaScript", iconKey: "javascript" },
      { name: "Tailwind CSS", iconKey: "tailwindcss" },
      { name: "HTML5", iconKey: "html5" },
      { name: "CSS3", iconKey: "css3" },
    ],
  },
  {
    id: "backend",
    index: "02",
    label: "Backend & APIs",
    description: "Reliable server logic, RESTful services, and secure application integrations.",
    items: [
      { name: "Node.js", iconKey: "nodejs" },
      { name: "Express.js", iconKey: "express" },
      { name: "REST APIs", iconKey: "api" },
      { name: "Socket.IO", iconKey: "socketio" },
    ],
  },
  {
    id: "database",
    index: "03",
    label: "Databases",
    description: "Structured, document, and caching stores for scalable product data.",
    items: [
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "PostgreSQL", iconKey: "postgresql" },
      { name: "MySQL", iconKey: "mysql" },
      { name: "Redis", iconKey: "redis" },
    ],
  },
  {
    id: "integrations",
    index: "04",
    label: "AI & Integrations",
    description: "Practical AI assistants, automated data workflows, and third-party tools.",
    items: [
      { name: "TensorFlow.js", iconKey: "tensorflow" },
      { name: "Web Crawling", iconKey: "cheerio" },
      { name: "API Integrations", iconKey: "webhook" },
      { name: "EmailJS", iconKey: "emailjs" },
    ],
  },
  {
    id: "devops",
    index: "05",
    label: "Deployment & Tools",
    description: "Source control, continuous deployment, and dependable web hosting.",
    items: [
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "Vercel", iconKey: "vercel" },
      { name: "Netlify", iconKey: "netlify" },
    ],
  },
];

/**
 * Recognition & Achievements (expandable section)
 */
export const milestones = [
  {
    id: "minithon",
    recognition: "3rd Runner Up",
    event: "Minithon Hackathon",
    organizer: "Thadomal Shahani Engineering College",
    date: "September 2025",
    project: "GradNest",
    summary:
      "Built a student accommodation comparison hub helping students evaluate pricing, amenities, and resident feedback across Mumbai campuses.",
  },
  {
    id: "scrollhacks",
    recognition: "Participant",
    event: "ScrollHacks Hackathon",
    organizer: "National Hackathon",
    date: "October 2024",
    project: "eScout",
    summary:
      "Developed a web search prototype using the MERN stack and Cheerio crawling to extract and summarize key information across web pages.",
  },
  {
    id: "dmce",
    recognition: "Participant",
    event: "DMCE Hackathon",
    organizer: "Datta Meghe College of Engineering",
    date: "March 2024",
    project: "MeetingMaster",
    summary:
      "Built an intelligent meeting workspace prototype combining real-time communication via Socket.IO and applied TensorFlow.js utilities.",
  },
];

/**
 * Simplified project types for the contact form
 */
export const projectTypeOptions = [
  "Website",
  "Mobile App",
  "Custom Software",
  "Business Automation",
  "AI Solution",
  "Agency Partnership",
  "Something Else",
];
