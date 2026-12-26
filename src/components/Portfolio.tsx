'use client';

import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { 
  GitBranch, 
  CheckCircle, 
  ExternalLink, 
  Globe, 
  Award, 
  LinkIcon, 
  Layers, 
  X,
  Sparkles,
  ArrowRight,
  Cpu,
  Terminal,
  FolderGit2,
  Bot,
  Send,
  Loader2,
  Mail,
  Download,
  ChevronDown
} from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

type PortfolioPalette = 'indigo' | 'emerald' | 'rose';
type PortfolioSection = 'about' | 'experience' | 'projects' | 'leadership' | 'skills';

interface ProjectItem {
  id: number;
  name: string;
  category: 'Enterprise' | 'Real Estate' | 'Education' | 'FinTech';
  type: string;
  company: string;
  timeline: string;
  link?: string | null;
  highlightMetric: string;
  shortDescription: string;
  longDescription: string;
  role: string;
  tags: string[];
}

const paletteGradients: Record<PortfolioPalette, string> = {
  indigo: 'from-indigo-400 via-sky-400 to-teal-400',
  emerald: 'from-emerald-400 via-teal-400 to-lime-400',
  rose: 'from-rose-400 via-pink-400 to-fuchsia-400',
};

const navigationItems: { id: PortfolioSection; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Career' },
  { id: 'projects', label: 'Work' },
  { id: 'leadership', label: 'Impact' },
  { id: 'skills', label: 'Tech Stack' },
];

export default function Portfolio() {
  const [palette, setPalette] = useState<PortfolioPalette>('indigo');
  const [activeSection, setActiveSection] = useState<PortfolioSection>('about');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeTab, setActiveTab] = useState<string>('All');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: "Hi! I'm Win Win Maw's AI assistant. Ask me about her experience, skills, or projects."
    }
  ]);
  const [conversationHistory, setConversationHistory] = useState<ChatMessage[]>([]);
  const [isSendingChat, setIsSendingChat] = useState(false);

  useEffect(() => {
    const savedPalette = window.localStorage.getItem('portfolio-palette');
    if (savedPalette === 'indigo' || savedPalette === 'emerald' || savedPalette === 'rose') {
      setPalette(savedPalette);
    }
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      return;
    }

    const sectionIds = navigationItems.map(({ id }) => id);
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        const activeId = sectionIds.find((id) => id === visibleSection?.target.id);

        if (activeId) {
          setActiveSection(activeId);
        }
      },
      { rootMargin: '-20% 0px -65% 0px' }
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });

    const revealTargets = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01 }
    );

    revealTargets.forEach((target) => revealObserver.observe(target));
    document.documentElement.classList.add('motion-ready');

    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
      document.documentElement.classList.remove('motion-ready');
    };
  }, []);

  const skillCategories = [
    { 
      category: 'Frontend Engineering', 
      items: ['Next.js (SSR / SSG)', 'React.js', 'TypeScript', 'Tailwind CSS', 'Responsive UI', 'Performance Optimization'] 
    },
    { 
      category: 'Full-Stack Development & Architecture', 
      items: ['Node.js & Express.js', 'Laravel (PHP)', 'Backend Development & Maintenance', 'API Payload & Response Design', 'Database / Data Modeling', 'RESTful APIs & WebSockets'] 
    },
    { 
      category: 'Cloud & Quality', 
      items: ['AWS S3, Amplify & EC2', 'Lambda@Edge & CloudFront', 'Cloudflare Turnstile', 'Manual QA', 'E2E Testing', 'Secure Deployments'] 
    },
    { 
      category: 'Architecture & Leadership', 
      items: ['Figma / Adobe XD', 'Technical Architecture', 'Team Mentorship', 'Code Review', 'Project Coordination', 'Cross-Team Delivery'] 
    }
  ];


const projects: ProjectItem[] = [
  {
    id: 1,
    name: "Enterprise Real Estate CRM Platform",
    category: "Enterprise",
    company: "Digital Insects Co.,Ltd",
    timeline: "Jun 2025 – Nov 2026",
    type: "Multi-Platform Enterprise Solution",
    highlightMetric: "Dynamic Multi-Role Lead Assignment & Dynamic Pipeline",
    shortDescription: "Architected a multi-platform CRM and mobile app featuring automated campaign segmentation, unified calendar operations, and public listing ingestion.",
    longDescription: `Led end-to-end software architecture and solution engineering for a high-security real estate CRM system.

Key Engineering & Leadership Highlights:
- Architected complex, multi-role lead assignment workflows across divisions with confidential room-level granular access controls.
- Integrated dynamic public website listing synchronization and automated web-scraping pipelines for continuous market lead ingestion.
- Built unified calendar scheduling modules handling appointment reminders and transport logistics tracking.
- Directed end-to-end manual QA cycles and login event security auditing for system integrity.`,
    role: "Lead Developer & System Architect",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "AWS", "Figma"]
  },
  {
    id: 2,
    name: "OneEstate Property & Condominium Management System",
    category: "Real Estate",
    company: "Digital Insects Co.,Ltd",
    timeline: "2026",
    type: "Resident Portal & Automated Billing Platform",
    highlightMetric: "Automated Monthly Billing & Facility Booking Engine",
    shortDescription: "Comprehensive estate management system streamlining resident invoicing, automated payment reminders, and conflict-free facility bookings.",
    longDescription: `Architected core operational and financial modules for a modern residential and estate management platform.

Key Engineering & Leadership Highlights:
- Engineered resident invoice summary dashboards and automated monthly payment reminder workflows to reduce overdue collections.
- Built smart facility booking modules with automated time-slot blocking and conflict prevention rules.
- Designed clean, accessible administrative and resident-facing interfaces in Figma for seamless daily property operations.
- Conducted end-to-end manual QA testing across billing calculations, booking edge cases, and role permissions.`,
    role: "Lead Developer & Project Coordinator",
    tags: ["Next.js", "TypeScript", "Node.js", "Tailwind CSS", "Figma"]
  },
  {
    id: 3,
    name: "New Home Realty & Dynamic Mapping Portal",
    category: "Real Estate",
    company: "Digital Insects Co.,Ltd",
    timeline: "Jul 2024 – Nov 2025",
    type: "High-Performance Property Search Engine",
    link: "https://www.newhomerealty.com.mm/",
    highlightMetric: "Lambda@Edge Masking & Server-Side Dynamic SSR",
    shortDescription: "High-volume listing platform with live Google Maps integration, 360 virtual tours, and custom server-side rendering for bot dynamic masking.",
    longDescription: `Engineered an advanced real estate discovery portal optimized for extreme SEO indexability and low latency map interactions.

Key Engineering & Leadership Highlights:
- Overcame indexing limitations by implementing Lambda@Edge request masking, bot detection, and custom URL rewriting at the CloudFront edge.
- Built synchronized split-screen map navigation with dynamic pin plotting using custom Google Maps overlays.
- Embedded real-time financial tools including mortgage and property tax calculation engines.
- Modeled multi-tiered relational database schemes allowing deep inheritance across categories and sub-property types.`,
    role: "Senior Frontend Lead & Solutions Architect",
    tags: ["React.js", "Next.js", "Google Maps API", "AWS Lambda@Edge", "WebSockets"]
  },
  {
    id: 4,
    name: "Education & School Management Platforms",
    category: "Education",
    company: "Digital Insects Co.,Ltd",
    timeline: "2024 – 2026",
    type: "Multi-Institution School ERP & Academic Lifecycle Platform",
    highlightMetric: "Education systems delivered across six institutions",
    shortDescription: "School platforms supporting enrollment, academics, grading, schedules, and certificate generation across six institutions.",
    longDescription: `Delivered customized academic management systems across NCELC, Edu-Pro, Mastery Path, AALS, School of Music, and May Japanese.

Key Engineering & Leadership Highlights:
- Designed multi-branch academic workflows for enrollments, class schedules, and instructor allocations.
- Developed server-side PDF generation engines to dynamically compile official exam report cards, student ID cards, and completion certificates.
- Spearheaded UI/UX design in Figma for role-based portals serving administrators, teachers, and students.
- Directed manual QA validation across grading formulas, multi-branch permissions, and attendance edge cases.`,
    role: "Lead Project Coordinator & Architect",
    tags: ["Next.js", "React.js", "TypeScript", "Node.js", "Tailwind CSS", "Figma"]
  },
  {
    id: 5,
    name: "Aung Thein Than Loyalty & Top-Up Platform",
    category: "FinTech",
    company: "Digital Insects Co.,Ltd",
    timeline: "Apr 2026 – May 2026",
    type: "Mobile App & Real-Time Admin Dashboard",
    highlightMetric: "Real-Time Point Ledger & Cross-Platform Sync",
    shortDescription: "Loyalty point top-up ecosystem featuring a Flutter mobile app, real-time transaction backend, and intuitive admin portal.",
    longDescription: `Managed cross-functional development to build a high-reliability point top-up and customer reward ecosystem.

Key Engineering & Leadership Highlights:
- Authored UI/UX wireframes and final interactive prototypes in Figma, establishing core brand visual guidelines.
- Engineered Node.js micro-services handling real-time point adjustments, transaction ledgers, and audit trails.
- Managed junior developers, setting code standards, reviewing Pull Requests, and validating mobile/web integration flows.`,
    role: "Lead Developer, UI/UX Designer & Project Coordinator",
    tags: ["Node.js", "Express.js", "Flutter", "Figma", "REST APIs"]
  }
];

  const categories = ['All', 'Enterprise', 'Real Estate', 'Education', 'FinTech'];

  const filteredProjects = activeTab === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  const handleSendChatMessage = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const userText = chatInput.trim();
    if (!userText || isSendingChat) return;

    setChatInput('');
    setChatMessages((messages) => [...messages, { role: 'user', text: userText }]);
    setIsSendingChat(true);

    try {
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history: conversationHistory.slice(-8)
        })
      });
      const result: { text?: string; error?: string } = await response.json();

      if (!response.ok) {
        setChatMessages((messages) => [
          ...messages,
          { role: 'assistant', text: result.error || 'The AI assistant could not respond.' }
        ]);
        return;
      }
      const responseText = result.text;
      if (typeof responseText !== 'string' || !responseText.trim()) {
        throw new Error('The AI assistant returned an empty response. Please try again.');
      }

      setChatMessages((messages) => [
        ...messages,
        { role: 'assistant', text: responseText }
      ]);
      setConversationHistory((history) => {
        const nextHistory = [
          ...history,
          { role: 'user' as const, text: userText },
          { role: 'assistant' as const, text: responseText }
        ];

        while (
          nextHistory.length > 8 ||
          nextHistory.reduce((total, entry) => total + entry.text.length, 0) > 8000
        ) {
          nextHistory.shift();
        }

        return nextHistory;
      });
    } catch (error) {
      setChatMessages((messages) => [
        ...messages,
        {
          role: 'assistant',
          text: error instanceof Error ? error.message : 'The AI assistant is temporarily unavailable.'
        }
      ]);
    } finally {
      setIsSendingChat(false);
    }
  };

  return (
    <div data-palette={palette} className="portfolio-shell min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Mobile-First Navigation Header */}
      <nav className="portfolio-nav border-b border-slate-800/80 bg-slate-900/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-[1fr_auto] items-center gap-y-1 py-2 sm:flex sm:h-16 sm:justify-between sm:gap-0 sm:py-0">
          <div className="flex items-center gap-2.5">
            <span className="brand-mark h-8 w-8 rounded-xl bg-indigo-500/15 text-indigo-300 grid place-items-center text-xs font-black tracking-tight">WW</span>
            <span className="text-base sm:text-lg font-bold tracking-tight text-white">Win Win Maw</span>
          </div>
          
          <div className="contents sm:order-2 sm:flex sm:items-center sm:gap-2">
            {/* Horizontal scrollable nav links for small screens */}
            <div className="col-span-2 row-start-2 flex w-full items-center justify-between gap-1 overflow-x-auto no-scrollbar py-1 text-xs font-medium sm:w-auto sm:justify-start sm:text-sm">
              {navigationItems.map(({ id, label }) => {
                const isActive = activeSection === id;

                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-1.5 transition ${
                      isActive
                        ? 'bg-indigo-500/10 text-indigo-300'
                        : 'text-slate-400 hover:bg-slate-800/70 hover:text-indigo-400'
                    }`}
                  >
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" aria-hidden="true" />}
                    {label}
                  </a>
                );
              })}
            </div>
            <label className="col-start-2 row-start-1 flex items-center gap-2 whitespace-nowrap text-slate-400">
              <span className="sr-only">Color palette</span>
              <span className="relative">
                <select
                  aria-label="Color palette"
                  value={palette}
                  onChange={(event) => {
                    const nextPalette = event.target.value;
                    if (nextPalette === 'indigo' || nextPalette === 'emerald' || nextPalette === 'rose') {
                      setPalette(nextPalette);
                      window.localStorage.setItem('portfolio-palette', nextPalette);
                    }
                  }}
                  className="min-h-9 appearance-none rounded-lg border border-slate-700 bg-slate-900 py-1 pl-2 pr-8 text-xs text-slate-200 outline-none transition focus:border-indigo-400"
                >
                  <option value="indigo">Indigo</option>
                  <option value="emerald">Emerald</option>
                  <option value="rose">Rose</option>
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                  size={14}
                />
              </span>
            </label>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="about" data-reveal className="portfolio-hero max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12 mt-6 sm:mt-10">
        <div className="hero-intro grid items-center gap-7 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-12">
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-500/10 text-indigo-300 rounded-full text-xs font-semibold mb-6 border border-indigo-500/20 leading-tight">
              <Sparkles size={14} className="shrink-0" />
              <span>Open to international opportunities</span>
            </div>

            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
              Software engineering · Product delivery · Team leadership
            </p>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-5">
              Win Win Maw<span className="text-indigo-400">.</span>
            </h1>
            <p className={`mb-5 text-xl sm:text-2xl font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-r ${paletteGradients[palette]}`}>
              Full-Stack Engineer · Team & Technical Lead
            </p>
            <p className="text-base sm:text-lg text-slate-300 font-normal max-w-2xl leading-relaxed mb-4">
              I build and maintain products across frontend and backend, lead engineering teams, and work directly with clients from requirements through delivery and ongoing support. My experience spans React, Next.js, backend services, APIs, databases, and cloud infrastructure across real estate, education, and fintech.
            </p>
          </div>

          <div className={`hero-portrait order-1 mx-auto rounded-[2rem] bg-gradient-to-br ${paletteGradients[palette]} p-1 lg:order-2 lg:mx-0`}>
            <Image
              src="/myimages/photo_2026-12-09%2022.57.57.jpeg"
              alt="Win Win Maw"
              width={691}
              height={691}
              priority
              className="h-40 w-40 rounded-[1.8rem] object-cover object-center ring-4 ring-slate-950 sm:h-48 sm:w-48 lg:h-64 lg:w-64"
            />
            <div className="portrait-caption">
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>Open to opportunities</span>
            </div>
          </div>
        </div>

        {/* Quick Highlights Grid - Single column on small mobile, 2 cols on mobile, 4 on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-10">
          <div className="stat-card p-3.5 sm:p-4 bg-slate-900/60 rounded-xl border border-slate-800">
            <div className="text-xl sm:text-2xl font-bold text-indigo-400">4+ Years</div>
            <div className="text-xs text-slate-400 mt-0.5">Engineering Growth</div>
          </div>
          <div className="stat-card p-3.5 sm:p-4 bg-slate-900/60 rounded-xl border border-slate-800">
            <div className="text-xl sm:text-2xl font-bold text-teal-400">Next.js & React</div>
            <div className="text-xs text-slate-400 mt-0.5">Primary Technical Focus</div>
          </div>
          <div className="stat-card p-3.5 sm:p-4 bg-slate-900/60 rounded-xl border border-slate-800">
            <div className="text-xl sm:text-2xl font-bold text-sky-400">Lead & Mentor</div>
            <div className="text-xs text-slate-400 mt-0.5">Team Leadership & QA Lead</div>
          </div>
          <div className="stat-card p-3.5 sm:p-4 bg-slate-900/60 rounded-xl border border-slate-800">
            <div className="text-xl sm:text-2xl font-bold text-indigo-400">AWS & Edge</div>
            <div className="text-xs text-slate-400 mt-0.5">S3, EC2, Lambda@Edge</div>
          </div>
        </div>

        {/* Mobile-First Full Width Action Buttons */}
        <div className="hero-actions flex flex-col sm:flex-row gap-3 sm:items-center">
          <a 
            href="https://linkedin.com/in/winwinmaw01" 
            target="_blank" 
            rel="noreferrer" 
            className="flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium transition shadow-lg shadow-indigo-600/20 text-sm"
          >
            <LinkIcon size={18} /> LinkedIn Profile
          </a>
          <a 
            href="https://github.com/WinWinMaw4" 
            target="_blank" 
            rel="noreferrer" 
            className="flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium border border-slate-700 transition text-sm"
          >
            <GitBranch size={18} /> GitHub Profile
          </a>
          <a
            href="mailto:mawinwinmaw4@gmail.com"
            className="flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium border border-slate-700 transition text-sm"
          >
            <Mail size={18} /> mawinwinmaw4@gmail.com
          </a>
          <a
            href="/resume/WinWin_Maw_Senior_Frontend.pdf"
            download="WinWin_Maw_Senior_Frontend.pdf"
            className="flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium border border-slate-700 transition text-sm"
          >
            <Download size={18} /> Senior Frontend Resume
          </a>
          <a
            href="/resume/WinWin_Maw_FullStack_Lead.pdf"
            download="WinWin_Maw_FullStack_Lead.pdf"
            className="flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium border border-slate-700 transition text-sm"
          >
            <Download size={18} /> Full Stack Lead Resume
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16 sm:space-y-20">
        
        {/* Career Progression Timeline */}
        <section id="experience" data-reveal>
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-1 flex items-center gap-2">
            <Terminal className="text-indigo-400 shrink-0" size={22} /> Career Growth & Leadership Path
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mb-6 sm:mb-8">Continuous 6-year progression at Digital Insects (formerly Axle Tech).</p>

          <div className="space-y-6 relative border-l-2 border-slate-800 ml-2 sm:ml-4 pl-4 sm:pl-6">
            
            {/* Role 1 */}
            <div className="relative">
              <span className="absolute -left-[21px] sm:-left-[31px] top-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full bg-indigo-500 border-4 border-slate-950"></span>
              <div className="bg-slate-900/40 p-4 sm:p-5 rounded-xl border border-slate-800/80">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-2 mb-2">
                  <h3 className="text-base sm:text-lg font-bold text-white">Lead Project Coordinator, Manager & Mentor</h3>
                  <span className="self-start text-[11px] px-2.5 py-0.5 bg-indigo-500/10 text-indigo-400 rounded-full border border-indigo-500/20 font-mono">July 2025 – Dec 2026</span>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-3">
                  Leading the engineering team, coordinating directly with clients, maintaining and improving delivered systems, conducting end-to-end manual QA, managing AWS deployments (S3, Amplify, EC2), and mentoring developers on system design.
                </p>
                <div className="flex flex-wrap gap-2 text-[11px] sm:text-xs text-slate-400 font-mono">
                  <span>• System Architecture</span>
                  <span>• Manual QA Lifecycle</span>
                  <span>• AWS Cloud</span>
                  <span>• Team Mentorship</span>
                  <span>• Client Communication</span>
                  <span>• Ongoing Maintenance</span>
                </div>
              </div>
            </div>

            {/* Role 2 */}
            <div className="relative">
              <span className="absolute -left-[21px] sm:-left-[31px] top-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full bg-slate-700 border-4 border-slate-950"></span>
              <div className="bg-slate-900/40 p-4 sm:p-5 rounded-xl border border-slate-800/80">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-2 mb-2">
                  <h3 className="text-base sm:text-lg font-bold text-white">Senior Frontend Developer & UI/UX Specialist</h3>
                  <span className="self-start text-[11px] px-2.5 py-0.5 bg-slate-800 text-slate-400 rounded-full font-mono">Sep 2024 – Jun 2025</span>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Engineered modular Next.js / React interfaces, translated Figma/Adobe XD designs into pixel-perfect frontend code, and optimized web performance.
                </p>
              </div>
            </div>

            {/* Role 3 */}
            <div className="relative">
              <span className="absolute -left-[21px] sm:-left-[31px] top-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full bg-slate-700 border-4 border-slate-950"></span>
              <div className="bg-slate-900/40 p-4 sm:p-5 rounded-xl border border-slate-800/80">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-2 mb-2">
                  <h3 className="text-base sm:text-lg font-bold text-white">Full-Stack Developer (React, Next.js, Laravel, Node.js)</h3>
                  <span className="self-start text-[11px] px-2.5 py-0.5 bg-slate-800 text-slate-400 rounded-full font-mono">Sep 2022 – Aug 2024</span>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Built full-stack applications leveraging React frontends paired with Laravel and Node.js backend APIs. Designed database structures and integrated dynamic UI flows.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Selected Projects Section */}
        <section id="projects" data-reveal>
          <div className="flex flex-col mb-6 border-b border-slate-800 pb-6 gap-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-1 flex items-center gap-2">
                <FolderGit2 className="text-indigo-400 shrink-0" size={22} /> Selected Projects
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm">A selection of platforms I helped design, build, and deliver at Digital Insects.</p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
              <div className="flex items-start gap-3">
                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-emerald-300">Open to remote roles and relocation</p>
                  <p className="mt-1 text-xs text-slate-400">Interested in contributing to a new team or project.</p>
                </div>
              </div>
              <a
                href="mailto:mawinwinmaw4@gmail.com"
                className="inline-flex min-h-[40px] items-center justify-center gap-2 self-start rounded-lg border border-emerald-500/30 px-3 py-2 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/10 sm:self-auto"
              >
                <Mail size={14} /> Email me
              </a>
            </div>

            {/* Touch-Friendly Horizontal Scroll Category Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-1 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition touch-manipulation min-h-[38px] ${
                    activeTab === cat 
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' 
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
            {filteredProjects.map((project) => (
              <div 
                key={project.id} 
                className="project-card group bg-slate-900/60 rounded-xl border border-slate-800/80 hover:border-indigo-500/50 transition duration-300 p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <span className="text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 sm:px-2.5 sm:py-1 bg-indigo-950/80 text-indigo-300 rounded border border-indigo-800/50">
                      {project.company} • {project.timeline}
                    </span>
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-indigo-400 transition p-1" aria-label="Visit external link">
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-indigo-400 transition mt-2 mb-1">
                    {project.name}
                  </h3>
                  <p className="text-xs text-indigo-400/90 font-medium mb-3">{project.role}</p>
                  <p className="mb-3 text-[10px] font-mono text-slate-400">
                    <span className="mr-1.5 text-slate-500">Solution:</span>{project.type}
                  </p>

                  <div className="mb-4 p-2.5 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-emerald-400 font-mono leading-snug">
                    ✦ {project.highlightMetric}
                  </div>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                    {project.shortDescription}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-[10px] sm:text-[11px] px-2 py-0.5 bg-slate-800 text-slate-300 rounded border border-slate-700/60 font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button 
                    onClick={() => setSelectedProject(project)}
                    className="w-full min-h-[44px] py-2.5 bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white text-xs font-semibold rounded-xl transition border border-slate-700/60 flex items-center justify-center gap-2 touch-manipulation"
                  >
                    <Layers size={14} /> Read Architecture & Case <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Engineering Leadership & Impact */}
        <section id="leadership" data-reveal>
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-1 flex items-center gap-2">
            <Award className="text-indigo-400 shrink-0" size={22} /> Engineering Leadership & Impact
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mb-6 sm:mb-8">
            Full-stack engineering, team leadership, client collaboration, and long-term product ownership.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            <article className="p-5 sm:p-6 bg-slate-900/40 rounded-xl border border-slate-800/80">
              <Cpu className="mb-3 text-indigo-400" size={24} />
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">Frontend & Backend Engineering</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Builds product features across React and Next.js interfaces, backend services, API integrations, and data models, and maintains systems after release.
              </p>
            </article>

            <article className="p-5 sm:p-6 bg-slate-900/40 rounded-xl border border-slate-800/80">
              <Terminal className="mb-3 text-indigo-400" size={24} />
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">Technical Direction & Quality</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Guides technology and architecture decisions, API payload and response design, database schemas, QA practices, cloud deployments, and maintainable delivery.
              </p>
            </article>

            <article className="p-5 sm:p-6 bg-slate-900/40 rounded-xl border border-slate-800/80">
              <Bot className="mb-3 text-indigo-400" size={24} />
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">Team Leadership & Mentorship</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Leads and mentors the engineering team through code reviews, implementation guidance, system-design discussions, clear standards, and ongoing technical feedback.
              </p>
            </article>

            <article className="p-5 sm:p-6 bg-slate-900/40 rounded-xl border border-slate-800/80">
              <Layers className="mb-3 text-indigo-400" size={24} />
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">Client Communication & Product Ownership</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Works directly with clients to clarify requirements, communicate progress, coordinate releases, and handle ongoing maintenance so products remain reliable after launch.
              </p>
            </article>
          </div>
        </section>

        {/* Technical Stack Grid */}
        <section id="skills" data-reveal>
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-1 flex items-center gap-2">
            <Cpu className="text-indigo-400 shrink-0" size={22} /> Technical Stack & Expertise
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mb-6 sm:mb-8">Full-stack technologies and practices across frontend, backend, cloud, quality, and team leadership.</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {skillCategories.map((group) => (
              <div key={group.category} className="skill-card p-4 sm:p-5 bg-slate-900/40 rounded-xl border border-slate-800/80">
                <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-3 sm:mb-4">{group.category}</h3>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-slate-300 text-xs sm:text-sm">
                      <CheckCircle size={14} className="text-indigo-400 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Language Certifications */}
        <section data-reveal>
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 border-b border-slate-800 pb-3">
            Education & Professional Credentials
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="credential-card p-5 sm:p-6 bg-slate-900/40 rounded-xl border border-slate-800">
              <Award className="text-indigo-400 mb-3" size={26} />
              <h3 className="text-base sm:text-lg font-bold text-white">Bachelor of Science (B.Sc), Computer Science</h3>
              <p className="text-slate-400 text-xs sm:text-sm mb-2">Dagon University • Dec 2016 – Mar 2024</p>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Comprehensive training in software engineering ethics, data structures, algorithms, and computing solutions architecture.
              </p>
            </div>

            <div className="credential-card p-5 sm:p-6 bg-slate-900/40 rounded-xl border border-slate-800">
              <Globe className="text-indigo-400 mb-3" size={26} />
              <h3 className="text-base sm:text-lg font-bold text-white">Diploma in English & Career Communication</h3>
              <p className="text-slate-400 text-xs sm:text-sm mb-2">SLD College • Nov 2024 – Mar 2026</p>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                95% Project Performance, 90% Participation. Proficient in technical documentation and cross-border team collaboration.
              </p>
            </div>

            <div className="credential-card p-5 sm:p-6 bg-slate-900/40 rounded-xl border border-slate-800">
              <Terminal className="text-indigo-400 mb-3" size={26} />
              <h3 className="text-base sm:text-lg font-bold text-white">Full-Stack Development & UI/UX Certification</h3>
              <p className="text-slate-400 text-xs sm:text-sm mb-2">MMS IT Professional Institute • Dec 2020 – Dec 2024</p>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Focused training in web design and full-stack development, including PHP and Laravel, React, TypeScript, and Three.js.
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* Touch-optimized Modal Overlay */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[85vh] sm:max-h-[90vh] overflow-y-auto p-5 sm:p-6 relative shadow-2xl">
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 bg-slate-800 text-slate-400 hover:text-white rounded-full transition min-h-[40px] min-w-[40px] flex items-center justify-center"
              aria-label="Close Modal"
            >
              <X size={18} />
            </button>

            <span className="text-[11px] text-indigo-400 font-semibold uppercase tracking-wide">{selectedProject.company} • {selectedProject.timeline}</span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-1 mb-1 pr-8">{selectedProject.name}</h3>
            <p className="text-xs text-slate-400 font-medium mb-4">{selectedProject.role}</p>
            
            <div className="prose prose-invert max-w-none text-slate-300 text-xs sm:text-sm mb-6 whitespace-pre-line leading-relaxed border-t border-b border-slate-800 py-4">
              {selectedProject.longDescription}
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:justify-between sm:items-center gap-3 pt-2">
              <button 
                onClick={() => setSelectedProject(null)}
                className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 bg-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-semibold transition"
              >
                Close Case Study
              </button>
              
              {selectedProject.link && (
                <a 
                  href={selectedProject.link} 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition"
                >
                  Visit Production Application <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {!isChatOpen && (
        <button
          type="button"
          onClick={() => setIsChatOpen(true)}
          className="hidden fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 min-h-12 flex items-center gap-2 rounded-full bg-indigo-600 px-4 text-white shadow-lg transition hover:bg-indigo-500"
          aria-label="Ask AI about Win Win Maw"
        >
          <Bot size={20} />
          <span className="text-xs font-semibold">Ask AI About Me</span>
        </button>
      )}

      {isChatOpen && (
        <section
          aria-label="AI chat about Win Win Maw"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex h-[min(34rem,80vh)] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl sm:w-96"
        >
          <header className="flex items-center justify-between border-b border-slate-700 bg-indigo-600 p-4 text-white">
            <div className="flex items-center gap-2">
              <Bot size={20} />
              <div>
                <h2 className="text-sm font-bold">Ask AI About Me</h2>
                <p className="text-[10px] text-indigo-100">Win Win Maw Candidate AI</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsChatOpen(false)}
              className="rounded-lg p-2 text-indigo-100 transition hover:bg-indigo-500 hover:text-white"
              aria-label="Close AI chat"
            >
              <X size={18} />
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs" aria-live="polite">
            {chatMessages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <p className={`max-w-[85%] whitespace-pre-wrap rounded-2xl p-3 leading-relaxed ${
                  message.role === 'user'
                    ? 'rounded-br-none bg-indigo-600 text-white'
                    : 'rounded-bl-none border border-slate-700 bg-slate-800 text-slate-200'
                }`}>
                  {message.text}
                </p>
              </div>
            ))}
            {isSendingChat && (
              <div className="flex items-center gap-2 text-slate-400" role="status">
                <Loader2 size={14} className="animate-spin text-indigo-400" />
                <span>Thinking...</span>
              </div>
            )}
          </div>

          <form onSubmit={handleSendChatMessage} className="flex gap-2 border-t border-slate-700 p-3">
            <input
              type="text"
              value={chatInput}
              onChange={(event) => setChatInput(event.target.value)}
              maxLength={6000}
              placeholder="Ask about skills, projects, experience, or paste a role description..."
              aria-label="Your message"
              className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!chatInput.trim() || isSendingChat}
              className="rounded-xl bg-indigo-600 p-2 text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </form>
        </section>
      )}

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-4 sm:px-6 py-8 border-t border-slate-800 mt-16 sm:mt-20 text-center text-slate-500 text-xs sm:text-sm">
        © {new Date().getFullYear()} Win Win Maw. Built with Next.js, TypeScript & Tailwind CSS.
      </footer>
    </div>
  );
}