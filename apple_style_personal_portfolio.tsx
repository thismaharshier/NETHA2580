import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  Play,
  Pause,
  Menu,
  X,
  ArrowUpRight,
  Download,
  Mail,
  Check,
  Sparkles,
  Layers,
  Cpu,
  Smartphone,
  Globe,
  Code2,
  Palette,
  Zap,
  Github,
  Linkedin,
  Copy,
  Calendar,
  MapPin,
  GraduationCap,
  Database,
  Brain,
  FileText,
  BookOpen,
  Award,
  Terminal,
  HeartPulse,
  ScanText,
  BarChart3
} from 'lucide-react';

/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — KAIRAMKOND MAHARSHI NETHA
 * Transparent, accurate student portfolio profile. Update your email and
 * verified project URLs here anytime.
 * ============================================================================
 */
const PORTFOLIO_DATA = {
  fullName: 'Kairamkond Maharshi Netha',
  name: 'Maharshi',
  initials: 'KM',
  role: 'Aspiring AI Engineer · B.Tech CSE (AI & ML)',
  tagline: 'Building Ideas Into Intelligent Solutions.',
  subTagline:
    'B.Tech CSE (AI & ML) student at IARE, Hyderabad — passionate about Artificial Intelligence, Machine Learning, Data Analytics, and Software Development.',
  college: 'Institute of Aeronautical Engineering (IARE), Hyderabad',
  degreeSummary: 'B.Tech CSE (AI & ML) · 3rd Year · 2028 Graduate · CGPA 7.05',
  location: 'Hyderabad, Telangana, India',
  availability: 'Open to Internships · 2028 Graduate · AI/ML Enthusiast',
  email: 'maharshi.netha@example.com', // Replace with your verified professional email
  socials: {
    github: 'https://github.com/thismaharshier',
    linkedin: 'https://www.linkedin.com/', // Replace with your verified LinkedIn URL
    codechef: 'https://www.codechef.com/', // Replace with your verified CodeChef URL
  },
  featuredProjects: [
    {
      id: 'skillgap-ai',
      theme: 'dark',
      eyebrow: 'Featured Project · AI & Data Analytics',
      title: 'AI Resume Skill Gap Analysis',
      tagline: 'Analyze resumes, uncover missing skills, and bridge career gaps.',
      description:
        'An AI-powered platform (SkillGap AI) that analyzes candidate resumes against target roles using Sentence-BERT semantic matching, identifies missing technical skills, and visualizes career readiness insights with Streamlit and Power BI.',
      role: 'Student Developer · AI & Analytics',
      year: '2025 – 2026',
      metrics: ['Sentence-BERT NLP', 'Power BI Insights', 'Streamlit Web App'],
      stack: ['Python', 'Sentence-BERT', 'SQL', 'Streamlit', 'Power BI'],
      githubUrl: 'https://github.com/thismaharshier',
      demoUrl: '#work',
    },
    {
      id: 'ai-bullet',
      theme: 'light',
      eyebrow: 'Featured Project · EdTech & AI',
      title: 'AI Bullet',
      tagline: 'Smarter, faster semester exam revision for IARE students.',
      description:
        'An AI-powered student revision platform built to help IARE engineering students prepare for semester examinations with structured, concise revision points and focused productivity tools.',
      role: 'Creator & Student Builder',
      year: '2025 – 2026',
      metrics: ['Built for IARE Students', 'Quick Exam Revision', 'AI-Powered Summaries'],
      stack: ['Artificial Intelligence', 'EdTech', 'Web Development', 'Student Productivity'],
      githubUrl: 'https://github.com/thismaharshier',
      demoUrl: '#work',
    },
  ],
  bentoItems: [
    {
      id: 'samvidha',
      theme: 'dark',
      title: 'Samvidha',
      subtitle: 'A unified student platform for IARE campus info and services.',
      category: 'Student Community · Web App',
      year: '2025 – 2026',
      role: 'Student Developer',
      description:
        'A student-focused web platform designed to help IARE students easily access useful college-related information, academic resources, and campus services powered by Firebase and AI integration.',
      metrics: ['IARE Focused', 'Firebase Backend', 'AI Integration'],
      stack: ['Web Applications', 'Firebase', 'AI Integration', 'Student Community'],
      visualType: 'samvidha',
    },
    {
      id: 'iare-docscan',
      theme: 'light',
      title: 'IARE DocScan',
      subtitle: 'Smart PDF scanning with OCR & multilingual text recognition.',
      category: 'AI · OCR · Mobile Concept',
      year: '2025 – 2026',
      role: 'Concept & Prototype Builder',
      description:
        'A document-scanning and PDF creation application concept featuring Optical Character Recognition (OCR) and multilingual text extraction tailored for fast academic note digitization.',
      metrics: ['Multilingual OCR', 'Instant PDF Export', 'Android Concept'],
      stack: ['AI', 'OCR', 'Android', 'PDF Processing'],
      visualType: 'docscan',
    },
    {
      id: 'ai-hospital',
      theme: 'light',
      title: 'AI Hospital Portal',
      subtitle: 'Streamlining hospital workflows with intelligent web tools.',
      category: 'Healthcare Tech · Team Concept',
      year: '2025 – 2026',
      role: 'Team Project Contributor',
      description:
        'A team-based project concept focused on leveraging Artificial Intelligence and modern web development to simplify patient records, appointment routing, and hospital management workflows.',
      metrics: ['Team Collaboration', 'Workflow Automation', 'Healthcare UI'],
      stack: ['AI', 'Web Development', 'Healthcare Technology'],
      visualType: 'hospital',
    },
    {
      id: 'sih-builder',
      theme: 'dark',
      title: 'Hackathons & GitHub',
      subtitle: 'Learning by building — from Smart India Hackathon to open repos.',
      category: 'Activities & Achievements',
      year: '2024 – Present',
      role: 'SIH Participant · Student Builder',
      description:
        'Actively participating in hackathons including Smart India Hackathon (SIH), collaborating on practical software ideas, and consistently shipping learning projects on GitHub.',
      metrics: ['SIH Participant', 'Active on GitHub', 'Learn by Building'],
      stack: ['Git & GitHub', 'Problem Solving', 'Team Hackathons', 'AI/ML'],
      visualType: 'sih',
    },
  ],
  carouselHighlights: [
    {
      id: 'slide-1',
      tag: 'Career Objective',
      title: 'Aspiring Software & AI Engineer.',
      subtitle:
        'Building strong foundations in computer science, problem-solving, and AI to secure impactful internships and high-growth engineering roles.',
      accent: 'from-blue-700 via-indigo-800 to-slate-950',
      cta: 'Read Objective',
    },
    {
      id: 'slide-2',
      tag: 'Hackathon',
      title: 'Smart India Hackathon (SIH) Participant',
      subtitle:
        'Collaborating with fellow engineers to ideate and prototype practical, real-world technology solutions under pressure.',
      accent: 'from-zinc-900 via-neutral-800 to-stone-950',
      cta: 'View Details',
    },
    {
      id: 'slide-3',
      tag: 'Philosophy',
      title: '“Learn by building, improve every day, and turn ideas into useful products.”',
      subtitle: 'Kairamkond Maharshi Netha — B.Tech CSE (AI & ML), IARE Hyderabad',
      accent: 'from-sky-700 via-blue-800 to-slate-950',
      cta: 'About Me',
    },
    {
      id: 'slide-4',
      tag: 'Focus Areas',
      title: 'AI/ML, Data Analytics & Software Development',
      subtitle:
        'Combining Python, SQL, Power BI, and modern web technologies to solve everyday student and industry problems.',
      accent: 'from-emerald-700 via-teal-800 to-slate-950',
      cta: 'View Skills',
    },
  ],
  bioParagraphs: [
    'I am Maharshi (Kairamkond Maharshi Netha), a passionate Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at the Institute of Aeronautical Engineering (IARE), Hyderabad.',
    'I am deeply interested in Artificial Intelligence, Machine Learning, Data Analytics, and Software Development. I have worked on practical projects such as AI Resume Skill Gap Analysis and AI Bullet, and I enjoy building student-focused technology solutions.',
    'My goal is to become a skilled Software / AI Engineer, gain valuable industry experience through internships, and build innovative products that solve real-world problems. I believe in learning by building, improving every day, and turning ideas into useful products.',
  ],
  education: [
    {
      period: '2024 — 2028',
      degree: 'B.Tech – Computer Science & Engineering (AI & ML)',
      institution: 'Institute of Aeronautical Engineering (IARE), Hyderabad',
      score: 'CGPA: 7.05 · Currently in 3rd Year',
    },
    {
      period: 'Intermediate (12th)',
      degree: 'Higher Secondary Education',
      institution: 'Telangana State Board',
      score: 'Percentage: 51.3%',
    },
    {
      period: 'SSC (10th)',
      degree: 'Secondary School Certificate',
      institution: 'Board of Secondary Education',
      score: 'GPA: 8.0',
    },
  ],
  activities: [
    {
      period: 'Ongoing',
      role: 'Student Developer & AI/ML Builder',
      org: 'Personal & Academic Projects',
      summary:
        'Developing AI-powered applications like SkillGap AI and AI Bullet while building practical software skills through GitHub repositories.',
    },
    {
      period: 'Hackathon',
      role: 'Smart India Hackathon (SIH) Participant',
      org: 'National Hackathon Initiative',
      summary:
        'Collaborated in team brainstorming, problem decomposition, and solution prototyping for real-world problem statements.',
    },
    {
      period: 'Campus Impact',
      role: 'Student Community Solutions Builder',
      org: 'IARE Student Ecosystem',
      summary:
        'Designing and building student-focused tools such as Samvidha, AI Bullet, and IARE DocScan to improve academic workflows.',
    },
  ],
  skills: [
    { name: 'Python', level: 'Beginner', icon: Code2 },
    { name: 'AI / Machine Learning', level: 'Beginner · Projects', icon: Brain },
    { name: 'Power BI', level: 'Project Experience', icon: BarChart3 },
    { name: 'SQL', level: 'Learning', icon: Database },
    { name: 'DBMS', level: 'Basic', icon: Layers },
    { name: 'Git & GitHub', level: 'Learning', icon: Terminal },
    { name: 'DSA', level: 'Starting', icon: Cpu },
    { name: 'OOP', level: 'Starting', icon: Sparkles },
    { name: 'HTML / CSS / JS', level: 'Learning', icon: Globe },
  ],
  targetSkills: [
    'Python Programming',
    'Data Structures & Algorithms',
    'SQL & DBMS',
    'Object-Oriented Programming',
    'Machine Learning',
    'Artificial Intelligence',
    'Operating Systems',
    'Computer Networks',
    'Git & GitHub',
    'Problem Solving',
    'Communication',
  ],
};

/**
 * ============================================================================
 * REUSABLE SCROLL-REVEAL COMPONENT
 * Uses IntersectionObserver to trigger Apple-style cubic-bezier entrances.
 * ============================================================================
 */
function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
      }}
      className={`transition-all duration-700 will-change-transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * ============================================================================
 * BESPOKE HARDWARE & UI MOCKUP VISUALS (Tailored to Maharshi's AI/ML Projects)
 * ============================================================================
 */

// 1. Hero Centerpiece: Sleek Studio Display showcasing Maharshi's AI/ML Workspace
function HeroDeviceVisual({ scrollY }) {
  const parallaxOffset = Math.min(scrollY * 0.08, 42);

  return (
    <div
      className="relative w-full max-w-5xl mx-auto mt-10 sm:mt-14 px-4 select-none"
      style={{
        transform: `translateY(${parallaxOffset}px)`,
        transition: 'transform 0.08s linear',
      }}
    >
      <div className="absolute -inset-6 bg-gradient-to-tr from-blue-500/10 via-indigo-400/10 to-cyan-300/10 blur-3xl rounded-full pointer-events-none" />

      <div className="relative rounded-[24px] sm:rounded-[32px] p-[6px] sm:p-[10px] bg-gradient-to-b from-[#2c2c2e] via-[#1c1c1e] to-[#0a0a0b] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.28)] border border-black/10">
        <div className="hidden sm:flex justify-center pb-1.5 pt-0.5">
          <div className="w-2 h-2 rounded-full bg-[#2c2c2e] ring-1 ring-white/10" />
        </div>

        <div className="relative overflow-hidden rounded-[18px] sm:rounded-[22px] bg-[#09090b] aspect-[16/10] sm:aspect-[16/9] border border-white/10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,113,227,0.38),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(124,58,237,0.32),_transparent_55%)]" />

          {/* Simulated Workspace Top Bar */}
          <div className="relative z-10 flex items-center justify-between px-4 sm:px-6 py-2.5 bg-white/[0.04] backdrop-blur-md border-b border-white/10 text-[10px] sm:text-xs text-white/75">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              </div>
              <span className="font-medium text-white/90 ml-2">Maharshi · AI Lab</span>
              <span className="hidden sm:inline text-white/45">SkillGap AI</span>
              <span className="hidden sm:inline text-white/45">AI Bullet</span>
              <span className="hidden sm:inline text-white/45">Samvidha</span>
            </div>
            <div className="flex items-center gap-2 text-white/60">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>IARE · CSE (AI &amp; ML)</span>
            </div>
          </div>

          {/* Workspace Interior Bento UI */}
          <div className="relative z-10 grid grid-cols-12 gap-3 sm:gap-4 p-4 sm:p-7 h-[calc(100%-36px)]">
            <div className="hidden sm:flex col-span-3 flex-col justify-between rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/10 p-4 text-left">
              <div className="space-y-3">
                <div className="text-[11px] uppercase tracking-wider text-white/40 font-semibold">
                  Active Projects
                </div>
                {['SkillGap AI', 'AI Bullet', 'Samvidha', 'IARE DocScan', 'Hospital Portal'].map(
                  (item, idx) => (
                    <div
                      key={item}
                      className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs ${
                        idx === 0
                          ? 'bg-[#0071E3] text-white font-medium shadow-sm'
                          : 'text-white/65'
                      }`}
                    >
                      <span>{item}</span>
                      <span className="text-[10px] opacity-60">0{idx + 1}</span>
                    </div>
                  )
                )}
              </div>
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-white/50">
                <span>github/thismaharshier</span>
                <span className="text-emerald-400">Live</span>
              </div>
            </div>

            <div className="col-span-12 sm:col-span-9 grid grid-rows-6 gap-3 sm:gap-4">
              <div className="row-span-4 rounded-2xl bg-gradient-to-br from-white/[0.09] to-white/[0.03] backdrop-blur-xl border border-white/10 p-5 sm:p-7 flex flex-col justify-between text-left relative overflow-hidden">
                <div className="absolute right-0 top-0 w-48 h-48 bg-blue-500/20 blur-3xl rounded-full" />
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-medium bg-white/10 text-white/90 border border-white/10">
                    <Brain className="w-3 h-3 text-sky-400" />
                    B.Tech CSE · AI &amp; ML
                  </span>
                  <span className="text-[10px] sm:text-xs font-mono text-white/45">
                    Class of 2028 · Hyderabad
                  </span>
                </div>
                <div>
                  <div className="text-xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white leading-tight">
                    Building Ideas Into Intelligent Solutions.
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] sm:text-xs text-white/55">
                    <span>AI &amp; ML</span>
                    <span>•</span>
                    <span>Data Analytics</span>
                    <span>•</span>
                    <span>Software Development</span>
                  </div>
                </div>
              </div>

              <div className="row-span-2 grid grid-cols-3 gap-3 sm:gap-4">
                {[
                  { label: 'B.Tech CGPA', val: '7.05', accent: 'text-emerald-400' },
                  { label: 'Projects Built', val: '5+', accent: 'text-sky-400' },
                  { label: 'Hackathons', val: 'SIH', accent: 'text-purple-300' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl sm:rounded-2xl bg-white/[0.05] backdrop-blur-lg border border-white/10 px-3 sm:px-5 py-2.5 flex flex-col justify-center text-left"
                  >
                    <span className="text-[10px] sm:text-xs text-white/45">{stat.label}</span>
                    <span
                      className={`text-base sm:text-2xl font-semibold tracking-tight ${stat.accent}`}
                    >
                      {stat.val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-[88%] h-2.5 sm:h-3.5 bg-gradient-to-b from-[#d2d2d7] to-[#86868b] rounded-b-xl opacity-80 shadow-md" />
    </div>
  );
}

// 2. Flagship Dark Band Mockup (AI Resume Skill Gap Analysis)
function SkillGapMockup() {
  return (
    <div className="relative w-full max-w-4xl mx-auto mt-10 sm:mt-12 px-4">
      <div className="absolute -inset-10 bg-gradient-to-r from-blue-600/20 via-indigo-500/20 to-violet-600/20 blur-3xl rounded-full pointer-events-none" />
      <div className="relative rounded-2xl sm:rounded-3xl bg-[#111113] border border-white/15 p-4 sm:p-6 shadow-[0_40px_100px_-20px_rgba(0,113,227,0.25)] overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-left">
          {/* Semantic Skill Matcher Panel */}
          <div className="md:col-span-7 rounded-2xl bg-gradient-to-br from-[#1c1c20] to-[#121215] border border-white/10 p-5 sm:p-6 flex flex-col justify-between min-h-[230px]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#0071E3] flex items-center justify-center text-white">
                  <Brain className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium text-white">SkillGap AI · Analyzer</span>
              </div>
              <span className="text-[11px] font-mono text-sky-400">Sentence-BERT</span>
            </div>

            <div className="my-5 space-y-3">
              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Matched Core Skills</span>
                  <span className="text-emerald-400 font-medium">78% Fit</span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-[#0071E3] to-emerald-400" />
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['Python', 'SQL', 'Power BI', 'Streamlit'].map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 rounded-full text-[11px] bg-emerald-500/15 text-emerald-300 border border-emerald-500/20"
                  >
                    ✓ {s}
                  </span>
                ))}
                {['Docker', 'MLOps'].map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 rounded-full text-[11px] bg-amber-500/15 text-amber-300 border border-amber-500/20"
                  >
                    + Gap: {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="text-[11px] text-white/45 flex items-center justify-between pt-2 border-t border-white/10">
              <span>Pipeline: Python → SQL → Power BI</span>
              <span>Streamlit UI</span>
            </div>
          </div>

          {/* Right Live Analytics Cards */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex-1 rounded-2xl bg-gradient-to-br from-blue-600/20 to-indigo-900/20 border border-blue-400/20 p-5 flex flex-col justify-between">
              <span className="text-xs text-blue-300 font-medium">Role Readiness Score</span>
              <div className="mt-3 flex items-end justify-between">
                <span className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  84%
                </span>
                <span className="text-xs text-emerald-400 bg-emerald-400/10 px-2.5 py-0.5 rounded-full">
                  AI/ML Track
                </span>
              </div>
            </div>
            <div className="rounded-2xl bg-[#18181b] border border-white/10 p-4 flex items-center justify-between">
              <div>
                <div className="text-xs text-white/45">Missing Skills Flagged</div>
                <div className="text-sm font-medium text-white mt-0.5">
                  Actionable Learning Path
                </div>
              </div>
              <BarChart3 className="w-6 h-6 text-[#2997FF]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 3. Flagship Light Band Mockup (AI Bullet Student Revision Platform)
function AIBulletMockup() {
  return (
    <div className="relative w-full max-w-3xl mx-auto mt-10 sm:mt-12 px-4 flex items-center justify-center gap-4 sm:gap-8">
      {/* Primary Phone */}
      <div className="relative w-[245px] sm:w-[275px] rounded-[40px] bg-[#1d1d1f] p-[9px] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.22)]">
        <div className="rounded-[32px] bg-white p-5 text-left overflow-hidden">
          <div className="w-20 h-5 bg-black rounded-full mx-auto mb-5" />
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#0071E3]">
            AI Bullet · IARE Revision
          </div>
          <div className="text-2xl font-bold tracking-tight text-[#1d1d1f] mt-0.5">
            Machine Learning
          </div>
          <div className="text-xs text-[#6e6e73] mt-0.5">Unit 3 · Quick Exam Bullets</div>

          <div className="mt-4 space-y-2.5">
            {[
              'Gradient Descent minimizes loss iteratively.',
              'Bias–Variance tradeoff prevents overfitting.',
              'Regularization (L1/L2) penalizes weights.',
            ].map((bullet, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[#f5f5f7] p-2.5 text-[11px] leading-snug text-[#1d1d1f] flex items-start gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3] mt-1 shrink-0" />
                <span>{bullet}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-black/5 flex items-center justify-between text-[11px] text-[#6e6e73]">
            <span>Semester Prep</span>
            <span className="font-semibold text-emerald-600">Ready</span>
          </div>
        </div>
      </div>

      {/* Secondary Offset Phone */}
      <div className="hidden sm:block relative w-[235px] rounded-[38px] bg-[#1d1d1f] p-[8px] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.16)] translate-y-6">
        <div className="rounded-[30px] bg-[#fbfbfd] p-5 text-left">
          <div className="w-16 h-4 bg-black rounded-full mx-auto mb-5" />
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6e6e73]">
            Exam Productivity
          </div>
          <div className="text-xl font-bold tracking-tight text-[#1d1d1f] mt-1">
            Fast Revision Mode
          </div>
          <div className="text-xs text-[#6e6e73] mt-0.5">5 Units · Condensed Notes</div>

          <div className="mt-5 space-y-2">
            {[
              { name: 'DBMS & SQL', pct: '90%' },
              { name: 'DSA Basics', pct: '75%' },
              { name: 'AI Foundations', pct: '85%' },
            ].map((sub) => (
              <div key={sub.name} className="rounded-xl bg-white border border-black/5 p-2.5">
                <div className="flex justify-between text-[11px] font-medium text-[#1d1d1f]">
                  <span>{sub.name}</span>
                  <span className="text-[#0071E3]">{sub.pct}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// 4. Bento Tile Mini-Visuals
function BentoVisual({ type }) {
  switch (type) {
    case 'samvidha':
      return (
        <div className="w-full max-w-[290px] mx-auto mt-6 grid grid-cols-2 gap-2.5 transition-transform duration-500 ease-out group-hover:scale-[1.04]">
          {[
            { label: 'Campus Updates', icon: BookOpen },
            { label: 'Student Services', icon: GraduationCap },
            { label: 'Firebase Sync', icon: Database },
            { label: 'AI Assistant', icon: Sparkles },
          ].map((tile) => {
            const Icon = tile.icon;
            return (
              <div
                key={tile.label}
                className="rounded-2xl bg-white/[0.08] border border-white/10 p-3.5 text-left flex flex-col gap-2"
              >
                <Icon className="w-4 h-4 text-[#2997FF]" />
                <span className="text-[11px] font-medium text-white/90">{tile.label}</span>
              </div>
            );
          })}
        </div>
      );
    case 'docscan':
      return (
        <div className="w-full max-w-[260px] mx-auto mt-6 transition-transform duration-500 ease-out group-hover:scale-[1.04]">
          <div className="rounded-2xl bg-white border border-black/10 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.12)] p-5 text-left">
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1d1d1f]">
                <ScanText className="w-4 h-4 text-[#0071E3]" /> OCR Active
              </span>
              <span className="text-[10px] font-mono text-[#0071E3] bg-[#0071E3]/10 px-2 py-0.5 rounded-full">
                PDF
              </span>
            </div>
            <div className="space-y-2">
              <div className="h-2 w-full rounded-full bg-[#e5e5ea]" />
              <div className="h-2 w-5/6 rounded-full bg-[#e5e5ea]" />
              <div className="h-2 w-2/3 rounded-full bg-[#0071E3]/30" />
            </div>
            <div className="mt-3 text-[10px] text-[#6e6e73]">Multilingual Text Recognition</div>
          </div>
        </div>
      );
    case 'hospital':
      return (
        <div className="w-full max-w-[280px] mx-auto mt-6 transition-transform duration-500 ease-out group-hover:scale-[1.04]">
          <div className="rounded-2xl bg-white border border-black/10 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.1)] p-4 text-left">
            <div className="flex items-center justify-between pb-3 border-b border-black/5">
              <div className="flex items-center gap-2">
                <HeartPulse className="w-4 h-4 text-rose-500" />
                <span className="text-xs font-semibold text-[#1d1d1f]">CareFlow AI Portal</span>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
            </div>
            <div className="grid grid-cols-2 gap-2.5 mt-3">
              <div className="rounded-xl bg-[#f5f5f7] p-2.5">
                <div className="text-[10px] text-[#6e6e73]">Triage Queue</div>
                <div className="text-sm font-semibold text-[#1d1d1f]">AI Assisted</div>
              </div>
              <div className="rounded-xl bg-[#f5f5f7] p-2.5">
                <div className="text-[10px] text-[#6e6e73]">Records</div>
                <div className="text-sm font-semibold text-[#0071E3]">Unified Web</div>
              </div>
            </div>
          </div>
        </div>
      );
    case 'sih':
    default:
      return (
        <div className="w-full max-w-[290px] mx-auto mt-6 rounded-2xl bg-[#161618] border border-white/10 p-4 text-left font-mono text-[11px] leading-relaxed text-white/75 transition-transform duration-500 ease-out group-hover:scale-[1.04]">
          <div>
            <span className="text-purple-400">const</span>{' '}
            <span className="text-sky-300">maharshi</span> = {'{'}
          </div>
          <div className="pl-4">
            hackathon: <span className="text-emerald-400">&apos;SIH Participant&apos;</span>,
          </div>
          <div className="pl-4">
            github: <span className="text-amber-300">&apos;@thismaharshier&apos;</span>,
          </div>
          <div className="pl-4">
            mindset: <span className="text-sky-300">&apos;Learn by Building&apos;</span>
          </div>
          <div>{'}'};</div>
        </div>
      );
  }
}

/**
 * ============================================================================
 * MAIN APPLICATION COMPONENT
 * ============================================================================
 */
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkNav, setIsDarkNav] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  // Interactive Modal States (no native alerts/confirms)
  const [activeProject, setActiveProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Contact Form State
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formSent, setFormSent] = useState(false);

  // Horizontal Carousel State
  const [activeSlide, setActiveSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const touchStartX = useRef(null);

  const totalSlides = PORTFOLIO_DATA.carouselHighlights.length;

  // Show subtle Apple-style pill toast
  const triggerToast = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 2800);
  }, []);

  // Copy email helper
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.email);
      triggerToast(`Copied ${PORTFOLIO_DATA.email} to clipboard`);
    } catch {
      triggerToast(`Email: ${PORTFOLIO_DATA.email}`);
    }
  };

  // Scroll listener for Hero parallax & Dark/Light Glass Navbar adaptation
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);

      // Detect if the navbar (top 48px) is currently overlapping a dark band
      const darkSections = document.querySelectorAll('[data-nav-theme="dark"]');
      let overlappingDark = false;
      darkSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 48 && rect.bottom >= 24) {
          overlappingDark = true;
        }
      });
      setIsDarkNav(overlappingDark);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Carousel Auto-Advance
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, 5200);
    return () => clearInterval(timer);
  }, [isAutoPlaying, totalSlides]);

  // Close modals on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
        setResumeOpen(false);
        setContactOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Carousel Swipe Handlers
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        setActiveSlide((prev) => (prev + 1) % totalSlides);
      } else {
        setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
      }
    }
    touchStartX.current = null;
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim()) return;
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setContactOpen(false);
      setContactForm({ name: '', email: '', message: '' });
      triggerToast('Message sent! I will get back to you shortly.');
    }, 1200);
  };

  const navLinks = [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Skills', href: '#skills' },
    { label: 'Activities', href: '#activities' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-white text-[#1D1D1F] overflow-x-hidden selection:bg-[#0071E3] selection:text-white apple-font">
      {/* Global Typography & Smooth Scroll Styles */}
      <style>{`
        html {
          scroll-behavior: smooth;
        }
        .apple-font {
          font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", "Helvetica Neue", Arial, sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        .apple-display {
          letter-spacing: -0.03em;
        }
        .apple-tight {
          letter-spacing: -0.022em;
        }
      `}</style>

      {/* ====================================================================
          1. STICKY GLASSMORPHISM NAVBAR
         ==================================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 border-b ${
          isDarkNav
            ? 'bg-[rgba(22,22,23,0.82)] text-[#F5F5F7] border-white/10'
            : 'bg-[rgba(255,255,255,0.82)] text-[#1D1D1F] border-black/[0.08]'
        }`}
        style={{ backdropFilter: 'saturate(180%) blur(20px)' }}
      >
        <nav
          aria-label="Primary Navigation"
          className="max-w-[1024px] mx-auto h-12 px-4 sm:px-6 flex items-center justify-between"
        >
          {/* Minimal Brand Mark */}
          <a
            href="#top"
            className="text-sm font-semibold tracking-tight flex items-center gap-2 py-2"
          >
            <span
              className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center ${
                isDarkNav ? 'bg-white text-black' : 'bg-[#1D1D1F] text-white'
              }`}
            >
              {PORTFOLIO_DATA.initials}
            </span>
            <span>{PORTFOLIO_DATA.name}</span>
          </a>

          {/* Centered Desktop Links */}
          <ul className="hidden md:flex items-center gap-7 text-xs font-normal">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`transition-opacity duration-200 hover:opacity-100 ${
                    isDarkNav ? 'text-white/80' : 'text-[#1D1D1F]/80'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Quick Action & Mobile Menu Trigger */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setContactOpen(true)}
              className="hidden sm:inline-flex items-center px-3.5 py-1 rounded-full text-xs font-medium bg-[#0071E3] hover:bg-[#0077ED] text-white transition-colors cursor-pointer"
            >
              Contact
            </button>

            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Clean Slide-Down Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
            mobileMenuOpen ? 'max-h-96 opacity-100 border-t' : 'max-h-0 opacity-0'
          } ${isDarkNav ? 'border-white/10 bg-[#161617]/95' : 'border-black/5 bg-white/95'}`}
        >
          <div className="px-6 py-4 flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-lg font-medium tracking-tight border-b border-current/10 last:border-0"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setContactOpen(true);
              }}
              className="mt-3 w-full py-2.5 rounded-full bg-[#0071E3] text-white text-sm font-medium"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </header>

      {/* ====================================================================
          2. HERO SPOTLIGHT SECTION (FULL-WIDTH)
         ==================================================================== */}
      <main id="top" className="pt-12">
        <section className="relative w-full bg-[#FBFBFD] pt-16 sm:pt-24 pb-20 sm:pb-28 text-center overflow-hidden">
          {/* Subtle Top Availability Ribbon */}
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F5F7] border border-black/[0.06] text-xs font-medium text-[#1D1D1F] mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{PORTFOLIO_DATA.availability}</span>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#0071E3] mb-2">
              {PORTFOLIO_DATA.fullName}
            </p>
            <h1 className="apple-display text-5xl sm:text-6xl md:text-[72px] font-semibold leading-[1.05] text-[#1D1D1F] px-4">
              {PORTFOLIO_DATA.name}
            </h1>
          </Reveal>

          <Reveal delay={120}>
            <p className="apple-tight mt-3 sm:mt-4 text-xl sm:text-2xl md:text-[28px] font-normal text-[#1D1D1F] max-w-2xl mx-auto px-6 leading-snug">
              {PORTFOLIO_DATA.tagline}
            </p>
            <p className="mt-2.5 text-base sm:text-[17px] text-[#6E6E73] max-w-2xl mx-auto px-6">
              {PORTFOLIO_DATA.role} · {PORTFOLIO_DATA.college}
            </p>
          </Reveal>

          {/* Dual Pill CTAs */}
          <Reveal delay={180}>
            <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-3.5 px-4">
              <a
                href="#work"
                className="px-6 py-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[15px] sm:text-[17px] font-normal transition-all duration-200 shadow-sm hover:shadow"
              >
                Explore Projects
              </a>
              <button
                onClick={() => setResumeOpen(true)}
                className="px-6 py-3 rounded-full border border-[#0071E3] text-[#0071E3] hover:bg-[#0071E3] hover:text-white text-[15px] sm:text-[17px] font-normal transition-all duration-200 cursor-pointer"
              >
                View Resume
              </button>
            </div>
          </Reveal>

          {/* Centerpiece Hardware Showcase with Parallax */}
          <Reveal delay={240}>
            <HeroDeviceVisual scrollY={scrollY} />
          </Reveal>
        </section>

        {/* ==================================================================
            3. FEATURED PROJECT SHOWCASE (2 FULL-BLEED STACKED BANDS)
           ================================================================== */}
        <section id="work" className="w-full space-y-3 bg-white">
          {PORTFOLIO_DATA.featuredProjects.map((project, index) => {
            const isDark = project.theme === 'dark';
            return (
              <div
                key={project.id}
                data-nav-theme={isDark ? 'dark' : 'light'}
                className={`w-full pt-16 sm:pt-24 pb-16 sm:pb-24 text-center overflow-hidden ${
                  isDark ? 'bg-black text-[#F5F5F7]' : 'bg-[#F5F5F7] text-[#1D1D1F]'
                }`}
              >
                <div className="max-w-5xl mx-auto px-6">
                  <Reveal>
                    <p
                      className={`text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2 ${
                        isDark ? 'text-[#2997FF]' : 'text-[#0071E3]'
                      }`}
                    >
                      {project.eyebrow}
                    </p>
                    <h2 className="apple-display text-4xl sm:text-5xl md:text-[56px] font-semibold leading-tight">
                      {project.title}
                    </h2>
                    <p
                      className={`apple-tight mt-2 text-xl sm:text-2xl md:text-[26px] font-normal ${
                        isDark ? 'text-[#F5F5F7]/90' : 'text-[#1D1D1F]'
                      }`}
                    >
                      {project.tagline}
                    </p>

                    {/* Dual Apple-Style Pill CTAs */}
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
                      <button
                        onClick={() => setActiveProject(project)}
                        className="px-6 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[15px] sm:text-[17px] transition-colors cursor-pointer"
                      >
                        Case Study
                      </button>
                      <button
                        onClick={() => setActiveProject(project)}
                        className={`inline-flex items-center gap-1 px-6 py-2.5 rounded-full border text-[15px] sm:text-[17px] transition-colors cursor-pointer ${
                          isDark
                            ? 'border-[#2997FF] text-[#2997FF] hover:bg-[#2997FF] hover:text-black'
                            : 'border-[#0071E3] text-[#0071E3] hover:bg-[#0071E3] hover:text-white'
                        }`}
                      >
                        <span>Live Demo</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </Reveal>

                  {/* Product Mockup */}
                  <Reveal delay={120}>
                    {index === 0 ? <SkillGapMockup /> : <AIBulletMockup />}
                  </Reveal>
                </div>
              </div>
            );
          })}
        </section>

        {/* ==================================================================
            6. ABOUT, EDUCATION, SKILLS & ACTIVITIES BAND
           ================================================================== */}
        <section id="about" className="w-full bg-[#F5F5F7] py-20 sm:py-28 px-6">
          <div className="max-w-5xl mx-auto">
            {/* Editorial Bio */}
            <Reveal>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
                <div className="md:col-span-4">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#0071E3]">
                    About Me
                  </span>
                  <h2 className="apple-display mt-2 text-3xl sm:text-4xl font-semibold text-[#1D1D1F]">
                    Learn by building. Improve every day.
                  </h2>
                </div>
                <div className="md:col-span-8 space-y-4">
                  {PORTFOLIO_DATA.bioParagraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className={`${
                        idx === 0
                          ? 'text-lg sm:text-[20px] text-[#1D1D1F]'
                          : 'text-base sm:text-[17px] text-[#6E6E73]'
                      } leading-relaxed font-normal`}
                    >
                      {para}
                    </p>
                  ))}
                  <div className="pt-2 flex flex-wrap items-center gap-6 text-sm text-[#6E6E73]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#1D1D1F]" />
                      {PORTFOLIO_DATA.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <GraduationCap className="w-4 h-4 text-[#1D1D1F]" />
                      {PORTFOLIO_DATA.degreeSummary}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Education Section */}
            <div id="education" className="mt-20 pt-16 border-t border-[#D2D2D7]">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#0071E3]">
                  Education
                </span>
                <h3 className="apple-display mt-1 text-2xl sm:text-4xl font-semibold text-[#1D1D1F] mb-10">
                  Academic Background.
                </h3>

                <div className="space-y-4">
                  {PORTFOLIO_DATA.education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="rounded-2xl bg-white p-6 sm:p-7 border border-black/[0.04] grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center"
                    >
                      <div className="md:col-span-3 text-sm font-medium text-[#6E6E73]">
                        {edu.period}
                      </div>
                      <div className="md:col-span-6">
                        <h4 className="text-base sm:text-lg font-semibold text-[#1D1D1F] tracking-tight">
                          {edu.degree}
                        </h4>
                        <p className="text-sm text-[#6E6E73] mt-0.5">{edu.institution}</p>
                      </div>
                      <div className="md:col-span-3 md:text-right">
                        <span className="inline-block px-3 py-1 rounded-full bg-[#F5F5F7] text-xs font-semibold text-[#1D1D1F]">
                          {edu.score}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Technical Skills Grid (Transparent Levels) */}
            <div id="skills" className="mt-20 pt-16 border-t border-[#D2D2D7]">
              <Reveal>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-2">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#0071E3]">
                      Technical Skills
                    </span>
                    <h3 className="apple-display mt-1 text-2xl sm:text-4xl font-semibold text-[#1D1D1F]">
                      Current Stack &amp; Growth Path.
                    </h3>
                  </div>
                  <p className="text-sm text-[#6E6E73]">
                    Transparent skill levels — updated as I learn and build.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                  {PORTFOLIO_DATA.skills.map((skill) => {
                    const Icon = skill.icon;
                    return (
                      <div
                        key={skill.name}
                        className="rounded-2xl bg-white p-5 sm:p-6 border border-black/[0.04] shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-shadow duration-300 flex flex-col justify-between gap-3"
                      >
                        <div className="flex items-center justify-between">
                          <div className="w-10 h-10 rounded-xl bg-[#F5F5F7] text-[#1D1D1F] flex items-center justify-center">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[11px] font-medium text-[#6E6E73]">
                            {skill.level}
                          </span>
                        </div>
                        <span className="text-[15px] font-semibold text-[#1D1D1F] tracking-tight">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Actively Targeting Skills Strip */}
                <div className="mt-8 rounded-2xl bg-white p-6 border border-black/[0.04]">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73] mb-3">
                    Core Areas Actively Developing
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {PORTFOLIO_DATA.targetSkills.map((item) => (
                      <span
                        key={item}
                        className="px-3.5 py-1.5 rounded-full bg-[#F5F5F7] text-xs font-medium text-[#1D1D1F]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Experience & Activities Timeline */}
            <div id="activities" className="mt-20 pt-16 border-t border-[#D2D2D7]">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#0071E3]">
                  Experience &amp; Activities
                </span>
                <h3 className="apple-display mt-1 text-2xl sm:text-4xl font-semibold text-[#1D1D1F] mb-10">
                  Hackathons, Projects &amp; Community.
                </h3>

                <div className="space-y-4">
                  {PORTFOLIO_DATA.activities.map((item) => (
                    <div
                      key={item.role}
                      className="rounded-2xl bg-white p-6 sm:p-8 border border-black/[0.04] grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start"
                    >
                      <div className="md:col-span-3 text-sm font-medium text-[#6E6E73] flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-[#0071E3]" />
                        <span>{item.period}</span>
                      </div>
                      <div className="md:col-span-9">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-lg sm:text-xl font-semibold text-[#1D1D1F] tracking-tight">
                            {item.role}
                          </h4>
                          <span className="text-sm font-medium text-[#0071E3]">{item.org}</span>
                        </div>
                        <p className="mt-2 text-[15px] sm:text-base text-[#6E6E73] leading-relaxed">
                          {item.summary}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ==================================================================
            7. MINIMALIST CONTACT CTA & MULTI-COLUMN FOOTER
           ================================================================== */}
        <section id="contact" className="w-full bg-white py-24 sm:py-32 px-6 text-center">
          <Reveal>
            <div className="max-w-2xl mx-auto">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0071E3]">
                Contact
              </span>
              <h2 className="apple-display mt-3 text-4xl sm:text-5xl md:text-6xl font-semibold text-[#1D1D1F] leading-tight">
                Let&apos;s connect &amp; build together.
              </h2>
              <p className="mt-4 text-lg sm:text-xl text-[#6E6E73]">
                Open to AI/ML, Data Analytics, and Software Development internships, hackathons,
                and collaborative student projects.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <button
                  onClick={() => setContactOpen(true)}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-base font-medium transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send a Message</span>
                </button>
                <a
                  href={PORTFOLIO_DATA.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] text-base font-normal transition-colors"
                >
                  <Github className="w-4 h-4 text-[#1D1D1F]" />
                  <span>github.com/thismaharshier</span>
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#D2D2D7] hover:bg-[#F5F5F7] text-[#1D1D1F] text-sm font-normal transition-colors cursor-pointer"
                >
                  <Copy className="w-4 h-4 text-[#6E6E73]" />
                  <span>Copy Email</span>
                </button>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* Apple-Style Structured Multi-Column Footer */}
      <footer className="w-full bg-[#F5F5F7] text-[#6E6E73] text-xs">
        <div className="max-w-[1024px] mx-auto px-6 py-10">
          <p className="pb-6 border-b border-[#D2D2D7] leading-relaxed">
            Portfolio of {PORTFOLIO_DATA.fullName} — B.Tech CSE (Artificial Intelligence &amp;
            Machine Learning) student at {PORTFOLIO_DATA.college}. Focused on AI/ML, Data
            Analytics, and Software Development.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-8 border-b border-[#D2D2D7]">
            <div>
              <h4 className="font-semibold text-[#1D1D1F] mb-3">Navigation</h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:underline hover:text-[#1D1D1F]">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-[#1D1D1F] mb-3">Projects</h4>
              <ul className="space-y-2">
                {PORTFOLIO_DATA.featuredProjects.map((p) => (
                  <li key={p.id}>
                    <button
                      onClick={() => setActiveProject(p)}
                      className="hover:underline hover:text-[#1D1D1F] cursor-pointer text-left"
                    >
                      {p.title}
                    </button>
                  </li>
                ))}
                {PORTFOLIO_DATA.bentoItems.slice(0, 3).map((b) => (
                  <li key={b.id}>
                    <button
                      onClick={() => setActiveProject(b)}
                      className="hover:underline hover:text-[#1D1D1F] cursor-pointer text-left"
                    >
                      {b.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-[#1D1D1F] mb-3">Online Profiles</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href={PORTFOLIO_DATA.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline hover:text-[#1D1D1F]"
                  >
                    <Github className="w-3.5 h-3.5" /> GitHub (@thismaharshier)
                  </a>
                </li>
                <li>
                  <a
                    href={PORTFOLIO_DATA.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline hover:text-[#1D1D1F]"
                  >
                    <Linkedin className="w-3.5 h-3.5" /> LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={PORTFOLIO_DATA.socials.codechef}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline hover:text-[#1D1D1F]"
                  >
                    <Code2 className="w-3.5 h-3.5" /> CodeChef
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-[#1D1D1F] mb-3">Status</h4>
              <p className="leading-relaxed mb-3">{PORTFOLIO_DATA.availability}</p>
              <button
                onClick={() => setResumeOpen(true)}
                className="text-[#0071E3] hover:underline font-medium cursor-pointer"
              >
                View Resume ›
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-[#86868B]">
            <p>
              Copyright © {new Date().getFullYear()} {PORTFOLIO_DATA.fullName}. All rights
              reserved.
            </p>
            <p>{PORTFOLIO_DATA.location}</p>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          INTERACTIVE MODAL: PROJECT CASE STUDY
         ==================================================================== */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md"
          onClick={() => setActiveProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-[28px] bg-white text-[#1D1D1F] p-7 sm:p-9 shadow-2xl border border-black/10 max-h-[90vh] overflow-y-auto"
          >
            <button
              aria-label="Close modal"
              onClick={() => setActiveProject(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] flex items-center justify-center text-[#1D1D1F] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-xs font-semibold uppercase tracking-widest text-[#0071E3]">
              {activeProject.category || activeProject.eyebrow || 'Case Study'}
            </span>
            <h3 className="apple-display mt-1 text-3xl sm:text-4xl font-semibold">
              {activeProject.title}
            </h3>
            {activeProject.role && (
              <p className="mt-1 text-sm text-[#6E6E73]">
                {activeProject.role} {activeProject.year ? `· ${activeProject.year}` : ''}
              </p>
            )}

            <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#1D1D1F]/90">
              {activeProject.description}
            </p>

            {activeProject.metrics && (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeProject.metrics.map((metric) => (
                  <div
                    key={metric}
                    className="rounded-2xl bg-[#F5F5F7] p-3.5 text-center text-sm font-medium text-[#1D1D1F]"
                  >
                    {metric}
                  </div>
                ))}
              </div>
            )}

            {activeProject.stack && (
              <div className="mt-6 flex flex-wrap gap-2">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-[#F5F5F7] text-xs font-medium text-[#6E6E73]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-8 flex items-center justify-end gap-3">
              <button
                onClick={() => setActiveProject(null)}
                className="px-5 py-2.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-sm font-medium text-[#1D1D1F] transition-colors cursor-pointer"
              >
                Close
              </button>
              <a
                href={activeProject.githubUrl || PORTFOLIO_DATA.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-sm font-medium text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          INTERACTIVE MODAL: RESUME PREVIEW
         ==================================================================== */}
      {resumeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md"
          onClick={() => setResumeOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-[28px] bg-white text-[#1D1D1F] p-7 sm:p-9 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <button
              aria-label="Close resume"
              onClick={() => setResumeOpen(false)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="border-b border-[#D2D2D7] pb-5">
              <h3 className="apple-display text-2xl sm:text-3xl font-semibold">
                {PORTFOLIO_DATA.fullName}
              </h3>
              <p className="text-sm text-[#6E6E73] mt-1">
                {PORTFOLIO_DATA.role} · {PORTFOLIO_DATA.location}
              </p>
              <p className="text-xs text-[#0071E3] mt-1">
                github.com/thismaharshier · {PORTFOLIO_DATA.email}
              </p>
            </div>

            <div className="py-5 space-y-5 text-sm">
              <div>
                <h4 className="font-semibold uppercase tracking-wider text-xs text-[#0071E3] mb-2">
                  Education
                </h4>
                <div className="space-y-2.5">
                  {PORTFOLIO_DATA.education.map((edu) => (
                    <div key={edu.degree} className="flex flex-wrap justify-between gap-1">
                      <div>
                        <span className="font-medium text-[#1D1D1F]">{edu.degree}</span>
                        <span className="text-[#6E6E73]"> — {edu.institution}</span>
                      </div>
                      <span className="text-[#6E6E73] font-medium">{edu.score}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold uppercase tracking-wider text-xs text-[#0071E3] mb-2">
                  Key Projects
                </h4>
                <div className="space-y-2.5">
                  {PORTFOLIO_DATA.featuredProjects.map((proj) => (
                    <div key={proj.id}>
                      <div className="font-medium text-[#1D1D1F]">{proj.title}</div>
                      <p className="text-[#6E6E73] text-xs mt-0.5">{proj.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold uppercase tracking-wider text-xs text-[#0071E3] mb-2">
                  Experience &amp; Activities
                </h4>
                <div className="space-y-2.5">
                  {PORTFOLIO_DATA.activities.map((act) => (
                    <div key={act.role}>
                      <div className="flex justify-between font-medium text-[#1D1D1F]">
                        <span>
                          {act.role} — {act.org}
                        </span>
                        <span className="text-[#6E6E73]">{act.period}</span>
                      </div>
                      <p className="text-[#6E6E73] text-xs mt-0.5">{act.summary}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold uppercase tracking-wider text-xs text-[#0071E3] mb-2">
                  Technical Skills
                </h4>
                <div className="flex flex-wrap gap-2">
                  {PORTFOLIO_DATA.skills.map((s) => (
                    <span
                      key={s.name}
                      className="px-3 py-1 rounded-full bg-[#F5F5F7] text-xs text-[#1D1D1F]"
                    >
                      {s.name} ({s.level})
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#D2D2D7] flex items-center justify-end gap-3">
              <button
                onClick={() => setResumeOpen(false)}
                className="px-5 py-2.5 rounded-full bg-[#F5F5F7] text-sm font-medium cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  window.print();
                  triggerToast('Print / Save as PDF dialog opened');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          INTERACTIVE MODAL: CONTACT FORM
         ==================================================================== */}
      {contactOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md"
          onClick={() => setContactOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-[28px] bg-white text-[#1D1D1F] p-7 sm:p-8 shadow-2xl"
          >
            <button
              aria-label="Close contact dialog"
              onClick={() => setContactOpen(false)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="apple-display text-2xl font-semibold">Start a conversation.</h3>
            <p className="text-sm text-[#6E6E73] mt-1">
              Tell me about your project or team. Usually reply within 24 hours.
            </p>

            {formSent ? (
              <div className="py-12 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                  <Check className="w-6 h-6" />
                </div>
                <p className="font-medium text-[#1D1D1F]">Message received!</p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="mt-5 space-y-3.5">
                <div>
                  <label className="block text-xs font-medium text-[#6E6E73] mb-1">Name</label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F5F5F7] border border-transparent focus:border-[#0071E3] focus:bg-white outline-none text-sm transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6E6E73] mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="jane@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F5F5F7] border border-transparent focus:border-[#0071E3] focus:bg-white outline-none text-sm transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6E6E73] mb-1">Message</label>
                  <textarea
                    rows={3}
                    required
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Let's build something great together..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F5F5F7] border border-transparent focus:border-[#0071E3] focus:bg-white outline-none text-sm transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Subtle Floating Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white text-sm font-medium shadow-xl flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}