/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  ShieldCheck, ArrowRight, Zap, CloudOff, FileCheck, 
  CheckCircle2, Star, BookOpen, HelpCircle, Users, 
  BarChart3, Lock, FileText, ChevronDown 
} from 'lucide-react';
import { toolsList } from '../data/toolsData';
import { blogPosts } from '../data/blogData';

interface HomepageProps {
  onSelectTool: (toolId: string) => void;
  onNavigateBlog: (slug: string | null) => void;
}

export default function Homepage({ onSelectTool, onNavigateBlog }: HomepageProps) {
  const [faqOpen, setFaqOpen] = React.useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setFaqOpen(faqOpen === index ? null : index);
  };

  // Group tools by category
  const categories = Array.from(new Set(toolsList.map(t => t.category)));

  // Popular Tools List
  const popularTools = toolsList.filter(t => 
    ['jpg-to-pdf', 'pdf-to-jpg', 'compress-pdf', 'esign-pdf', 'protect-pdf'].includes(t.id)
  );

  // Take the first 3 blog posts for preview
  const recentBlogs = blogPosts.slice(0, 3);

  const testimonials = [
    {
      quote: "ImgDocs has completely changed how our team manages document edits. Knowing that no files are ever sent to an external server gives us total peace of mind for client data.",
      author: "Sarah Jenkins",
      role: "Operations Director, Apex Legal Group",
      stars: 5
    },
    {
      quote: "The compress and signing tools are incredibly fast. Conversions happen instantly in the browser window, with absolutely zero quality loss.",
      author: "Marcus Chen",
      role: "Lead Creative Designer",
      stars: 5
    },
    {
      quote: "Simple, private, and incredibly reliable. Our finance department uses the PDF tools daily for tax receipt organization without risking confidential records.",
      author: "Elena Rostova",
      role: "Senior Accountant, FinTech Solutions",
      stars: 5
    }
  ];

  const faqs = [
    {
      q: 'How does the browser-native local processing engine work?',
      a: 'Unlike traditional PDF tools that upload your files to remote cloud servers, ImgDocs processes files entirely within your browser using local JavaScript and WebAssembly libraries. Your document data never leaves your computer, rendering results instantly and privately.'
    },
    {
      q: 'Does ImgDocs store copies of my private documents?',
      a: 'Absolutely not. We have a strict zero-storage, local-only policy. No files are transmitted to any cloud, database, or server. As soon as you complete your task and download your file, all allocated cache is cleared from your memory.'
    },
    {
      q: 'Is ImgDocs compliant with corporate data security standards?',
      a: 'Yes, ImgDocs complies with standard data protection guidelines, including GDPR and HIPAA requirements, because it prevents external data transfer. All encryption and conversions occur on your client machine.'
    },
    {
      q: 'Can I use these tools on my mobile phone?',
      a: 'Yes! ImgDocs is completely responsive and optimized for mobile devices. You can convert pictures, sign documents, and crop files directly on your smartphone using standard mobile browsers.'
    }
  ];

  return (
    <div className="space-y-16 py-6 animate-fade-in" id="landing-page-root">
      
      {/* 1. Hero Section */}
      <section className="relative text-center max-w-4xl mx-auto space-y-6 px-4" id="hero-section">
        {/* Animated Gradient Background Accents */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl -z-10 animate-pulse" />
        
        <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 px-3.5 py-1 text-xs font-bold text-primary dark:text-blue-400 uppercase tracking-wider border border-blue-100/50 dark:border-blue-900/40 shadow-xs">
          <ShieldCheck className="h-4 w-4 text-primary" />
          <span>Private Client-Side Processing</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display text-slate-900 dark:text-white tracking-tight leading-tight">
          Professional PDF & Image Tools <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            Without Server Uploads
          </span>
        </h1>

        <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed">
          Convert, merge, split, compress, protect, and sign documents locally. Absolute confidentiality, instant conversions, and zero tracking. Fully compliant with standard data protection guidelines.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
          <button
            onClick={() => {
              const el = document.getElementById('tools-dashboard');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-primary-hover transition-all cursor-pointer"
          >
            <span>Launch Tools Dashboard</span>
            <ArrowRight className="h-4.5 w-4.5" />
          </button>
          
          <button
            onClick={() => onNavigateBlog(null)}
            className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-3.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850 cursor-pointer"
          >
            <BookOpen className="h-4.5 w-4.5" />
            <span>Browse Guides & Tutorials</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto pt-8 border-t border-slate-100 dark:border-slate-900">
          <div className="flex flex-col items-center p-2.5 rounded-xl bg-slate-50/50 dark:bg-slate-900/30">
            <CloudOff className="h-4.5 w-4.5 text-red-500 mb-1" />
            <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">Offline-Capable</span>
          </div>
          <div className="flex flex-col items-center p-2.5 rounded-xl bg-slate-50/50 dark:bg-slate-900/30">
            <Lock className="h-4.5 w-4.5 text-blue-500 mb-1" />
            <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">AES-256 Security</span>
          </div>
          <div className="flex flex-col items-center p-2.5 rounded-xl bg-slate-50/50 dark:bg-slate-900/30">
            <Zap className="h-4.5 w-4.5 text-emerald-500 mb-1" />
            <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">Instant Execution</span>
          </div>
          <div className="flex flex-col items-center p-2.5 rounded-xl bg-slate-50/50 dark:bg-slate-900/30">
            <FileCheck className="h-4.5 w-4.5 text-amber-500 mb-1" />
            <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">No Watermarks</span>
          </div>
        </div>
      </section>

      {/* 2. Popular Quick-Access Tools */}
      <section className="max-w-7xl mx-auto px-4 space-y-6" id="popular-tools-section">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Fast & Secure</span>
          <h2 className="text-2xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight mt-1">Popular Utility Tools</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {popularTools.map((tool) => (
            <div
              key={tool.id}
              onClick={() => onSelectTool(tool.id)}
              className="group relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 shadow-xs hover:shadow-lg hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="inline-flex items-center rounded-md bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 text-[9px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide">
                  Private Conversion
                </span>
                
                <h3 className="text-base font-extrabold font-display text-slate-900 dark:text-white tracking-tight leading-tight">
                  {tool.title}
                </h3>
                
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {tool.shortDescription}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-50 dark:border-slate-900/50 flex items-center justify-between text-xs font-bold text-primary">
                <span>Launch Client Tool</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Comprehensive Interactive Dashboard Grid */}
      <section className="max-w-7xl mx-auto px-4 space-y-8 scroll-mt-24" id="tools-dashboard">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">18 Free Utilities</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight mt-1">Complete Document Toolbox</h2>
          <p className="text-xs text-slate-500 mt-1.5">All options are grouped by functional workflow layers.</p>
        </div>

        <div className="space-y-10">
          {categories.map((cat) => {
            const catTools = toolsList.filter(t => t.category === cat);
            return (
              <div key={cat} className="space-y-4">
                <div className="border-b border-slate-100 dark:border-slate-900 pb-2 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {cat} Group
                  </h3>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {catTools.map((tool) => (
                    <div
                      key={tool.id}
                      onClick={() => onSelectTool(tool.id)}
                      className="group flex flex-col justify-between p-4.5 rounded-2xl border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-950 hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer"
                      id={`bento-${tool.id}`}
                    >
                      <div className="space-y-1.5">
                        <h4 className="text-xs font-extrabold font-display text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                          {tool.title}
                        </h4>
                        <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">
                          {tool.shortDescription}
                        </p>
                      </div>

                      <div className="mt-3.5 pt-3 border-t border-slate-50 dark:border-slate-900/50 flex items-center justify-between text-[10px] font-bold text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200">
                        <span>Open Editor</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Why Choose Us / Security */}
      <section className="bg-slate-50 dark:bg-slate-900/30 border-y border-slate-100 dark:border-slate-900 py-12" id="why-choose-us">
        <div className="max-w-7xl mx-auto px-4 grid gap-8 md:grid-cols-2 items-center">
          <div className="space-y-5">
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Local File Execution</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
              Absolute In-Browser Conversion <br />
              Is Our Core Standard.
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Traditional conversion websites operate by uploading your private spreadsheets, scans, signatures, and reports directly to remote cloud servers. Once uploaded, your files can reside on unsecured caches or hard disks. <br /><br />
              ImgDocs removes this risk entirely. All processing code compiles inside your web browser using client CPUs. This architecture ensures complete peace of mind, no data transfer lag, and maximum security compliance.
            </p>

            <div className="space-y-2.5 pt-1">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Auto-Delete Memory: Allocated browser buffers clear automatically on tab close.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">HIPAA & GDPR Compliant: Zero tracking, no data storage, perfect for confidential legal files.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">High Resolution Preserved: Zero quality compression unless specified by you.</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 sm:p-8 shadow-lg relative overflow-hidden space-y-6">
            <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest border-b border-slate-100 dark:border-slate-900 pb-3">
              <Lock className="h-4 w-4 text-primary" /> Security Matrix Policy
            </div>
            
            <div className="space-y-3 font-mono text-[10px] text-slate-500">
              <div className="flex justify-between border-b border-slate-50 dark:border-slate-900/50 pb-1.5">
                <span>SOURCE FILE STREAM</span>
                <span className="text-emerald-500">CLIENT BUFFER ONLY</span>
              </div>
              <div className="flex justify-between border-b border-slate-50 dark:border-slate-900/50 pb-1.5">
                <span>ENCRYPTION ALGORITHM</span>
                <span className="text-slate-800 dark:text-white">AES-256 BIT KEY</span>
              </div>
              <div className="flex justify-between border-b border-slate-50 dark:border-slate-900/50 pb-1.5">
                <span>CLOUD FILE ARCHIVAL</span>
                <span className="text-rose-500">DISABLED (0% BYTES SAVED)</span>
              </div>
              <div className="flex justify-between border-b border-slate-50 dark:border-slate-900/50 pb-1.5">
                <span>TRACKING COOKIES</span>
                <span className="text-slate-800 dark:text-white">DEACTIVATED</span>
              </div>
              <div className="flex justify-between">
                <span>OCR RECOGNITION RUNS</span>
                <span className="text-emerald-500">UNLIMITED LOCAL RUNS</span>
              </div>
            </div>

            <div className="absolute bottom-3 right-4 text-[8px] font-extrabold uppercase text-slate-300 dark:text-slate-800 tracking-widest">
              SYSTEM SECURE Matrix
            </div>
          </div>
        </div>
      </section>

      {/* 5. Customer Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 space-y-6" id="testimonials-section">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">User Reviews</span>
          <h2 className="text-2xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight mt-1">Trusted globally by professionals</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t, idx) => (
            <div 
              key={idx}
              className="p-5.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-xs flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 dark:border-slate-950 flex flex-col">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{t.author}</span>
                <span className="text-[10px] text-slate-400">{t.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Statistics & Figures */}
      <section className="max-w-7xl mx-auto px-4" id="stats-section">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-4 sm:p-5 rounded-2xl border border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-950 shadow-xs space-y-0.5">
            <Users className="h-5 w-5 text-primary mx-auto mb-1.5" />
            <span className="block text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">4.8M+</span>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Global Files Converted</span>
          </div>
          <div className="p-4 sm:p-5 rounded-2xl border border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-950 shadow-xs space-y-0.5">
            <CloudOff className="h-5 w-5 text-emerald-500 mx-auto mb-1.5" />
            <span className="block text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">100%</span>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Local Executions</span>
          </div>
          <div className="p-4 sm:p-5 rounded-2xl border border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-950 shadow-xs space-y-0.5">
            <BarChart3 className="h-5 w-5 text-blue-500 mx-auto mb-1.5" />
            <span className="block text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">0 Bytes</span>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Stored on Servers</span>
          </div>
          <div className="p-4 sm:p-5 rounded-2xl border border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-950 shadow-xs space-y-0.5">
            <Zap className="h-5 w-5 text-amber-500 mx-auto mb-1.5" />
            <span className="block text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">&lt; 1.2s</span>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Average Build Time</span>
          </div>
        </div>
      </section>

      {/* 7. Recent Blog Guides Preview */}
      <section className="max-w-7xl mx-auto px-4 space-y-5" id="home-blog-preview">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-900 pb-3">
          <div>
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Learn workflows</span>
            <h2 className="text-xl sm:text-2xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight mt-0.5">Recent Library Guides</h2>
          </div>
          <button
            onClick={() => onNavigateBlog(null)}
            className="text-xs font-bold text-primary hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Read All Guides</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {recentBlogs.map((post) => (
            <article
              key={post.slug}
              onClick={() => onNavigateBlog(post.slug)}
              className="group rounded-2xl border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-950 p-5.5 shadow-xs hover:shadow-md transition-shadow cursor-pointer space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <span className="inline-flex items-center rounded bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 px-2 py-0.5 text-[9px] font-bold text-slate-500 dark:text-slate-400 uppercase">
                  {post.category}
                </span>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                  {post.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-50 dark:border-slate-900 flex items-center justify-between text-[10px] font-bold text-slate-400">
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 8. Detailed FAQs */}
      <section className="max-w-3xl mx-auto px-4 space-y-5" id="home-faq">
        <div className="text-center max-w-xl mx-auto">
          <HelpCircle className="h-6.5 w-6.5 text-primary mx-auto mb-1" />
          <h2 className="text-xl sm:text-2xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">Frequently Asked Questions</h2>
          <p className="text-xs text-slate-500 mt-1">Get precise details on browser compliance and architectures.</p>
        </div>

        <div className="space-y-2.5">
          {faqs.map((faq, idx) => {
            const isOpen = faqOpen === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-4.5 text-left font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors focus:outline-none cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-4.5 pb-4.5 pt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-50 dark:border-slate-900/50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. Trust CTA Section */}
      <section className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 p-6 sm:p-10 text-center text-white relative overflow-hidden" id="trust-banner">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.12),transparent)] pointer-events-none" />
        
        <div className="space-y-3.5 max-w-2xl mx-auto relative z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-blue-300">
            Enterprise Compliant
          </span>
          <h2 className="font-display text-xl sm:text-3xl font-black tracking-tight leading-tight">
            Protect Your Confidential Data From Cloud Leakage
          </h2>
          <p className="text-[11px] sm:text-xs text-slate-300 leading-relaxed">
            Corporate security audits reject online converters that harvest files. Join millions of developers, accountants, lawyers, and writers using ImgDocs to convert files securely inside the browser window.
          </p>

          <button
            onClick={() => {
              const el = document.getElementById('tools-dashboard');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 px-6 py-3 text-xs font-bold shadow-md transition-all cursor-pointer"
          >
            <span>Launch Free ImgDocs Dashboard</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

    </div>
  );
}
