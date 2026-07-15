/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { toolsList } from '../data/toolsData';
import { 
  ChevronRight, CheckCircle2, HelpCircle, 
  ChevronDown, ArrowRight, ShieldCheck, FileText 
} from 'lucide-react';

interface ToolSEOContentProps {
  toolId: string;
  onNavigateTool: (id: string) => void;
}

export default function ToolSEOContent({ toolId, onNavigateTool }: ToolSEOContentProps) {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  // Normalize kebab/snake casing to find the tool
  const normalizedId = toolId.replace('_', '-');
  const tool = toolsList.find(t => t.id === toolId || t.id === normalizedId);

  if (!tool) return null;

  // Find 3 related tools in the same category or overall
  const relatedTools = toolsList
    .filter(t => t.id !== tool.id && (t.category === tool.category || t.category === 'Optimize & Edit'))
    .slice(0, 3);

  const toggleFaq = (idx: number) => {
    setFaqOpen(faqOpen === idx ? null : idx);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-12 pt-12 border-t border-slate-150 dark:border-slate-800" id="tool-seo-container">
      
      {/* 1. Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider" aria-label="Breadcrumb" id="tool-breadcrumb">
        <button 
          onClick={() => onNavigateTool('home')}
          className="hover:text-primary transition-colors cursor-pointer"
        >
          Home
        </button>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-slate-500">{tool.category}</span>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-slate-800 dark:text-white font-black">{tool.title}</span>
      </nav>

      {/* 2. Step-by-Step Guide Section */}
      <section className="space-y-6" id="tool-steps-section">
        <div className="border-l-4 border-primary pl-4">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            How to use {tool.title}
          </h2>
          <p className="text-xs text-slate-500 mt-1">Get instant results in five fast steps.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {tool.stepByStep.map((step, idx) => (
            <div 
              key={idx} 
              className="relative p-5 rounded-2xl border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-light text-primary font-mono text-xs font-bold mb-3">
                0{idx + 1}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">
                {step}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Benefits Grid */}
      <section className="space-y-6" id="tool-benefits-section">
        <div className="border-l-4 border-primary pl-4">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Key Benefits & Privacy Features
          </h2>
          <p className="text-xs text-slate-500 mt-1">Why professional teams choose our offline-first browser editor.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {tool.benefits.map((benefit, idx) => {
            const [headline, detail] = benefit.split(': ');
            return (
              <div 
                key={idx}
                className="flex items-start gap-3.5 p-5 rounded-2xl border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-xs"
              >
                <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-black text-slate-800 dark:text-slate-100 uppercase tracking-wide">
                    {headline}
                  </h4>
                  {detail && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                      {detail}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Deep Editorial/Exploratory Copy (800-1200 Words) */}
      <section className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 text-sm leading-relaxed space-y-6" id="tool-editorial-content">
        <div className="border-l-4 border-primary pl-4 mb-4">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight m-0">
            About {tool.title}
          </h2>
          <p className="text-xs text-slate-500 mt-1">Deep analysis, technical specs, and enterprise data protection compliance guides.</p>
        </div>

        <div className="bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl border border-slate-150 dark:border-slate-800 p-6 sm:p-8 space-y-4">
          {tool.description.split('\n\n').map((paragraph, index) => {
            if (paragraph.startsWith('### ')) {
              return (
                <h3 key={index} className="text-base sm:text-lg font-black font-display text-slate-800 dark:text-white tracking-tight pt-3">
                  {paragraph.replace('### ', '')}
                </h3>
              );
            }
            if (paragraph.startsWith('- ')) {
              return (
                <ul key={index} className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {paragraph.split('\n').map((li, liIdx) => (
                    <li key={liIdx} className="leading-relaxed">
                      {li.replace('- ', '')}
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={index} className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {paragraph}
              </p>
            );
          })}
        </div>
      </section>

      {/* 5. Tool Specific FAQs */}
      <section className="space-y-6" id="tool-faq-section">
        <div className="border-l-4 border-primary pl-4">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-slate-500 mt-1">Get answers regarding secure browser processing parameters.</p>
        </div>

        <div className="space-y-3">
          {tool.faqs.map((faq, idx) => {
            const isOpen = faqOpen === idx;
            return (
              <div 
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-4.5 text-left font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="h-4.5 w-4.5 text-primary shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown className={`h-4.5 w-4.5 text-slate-400 transition-transform shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-50 dark:border-slate-900/50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Related Tools / Internal Link Matrix */}
      <section className="space-y-6" id="tool-related-section">
        <div className="border-l-4 border-primary pl-4">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Related Document Utilities
          </h2>
          <p className="text-xs text-slate-500 mt-1">Continue workflow operations securely inside your browser session.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {relatedTools.map((rel) => (
            <div 
              key={rel.id}
              onClick={() => {
                let targetId = rel.id;
                if (rel.id === 'jpg-to-pdf') targetId = 'jpg_to_pdf';
                if (rel.id === 'pdf-to-jpg') targetId = 'pdf_to_jpg';
                if (rel.id === 'compress-pdf') targetId = 'compress';
                onNavigateTool(targetId);
              }}
              className="group flex flex-col justify-between p-5 rounded-2xl border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-950 hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer"
            >
              <div className="space-y-2">
                <h4 className="text-xs font-black text-slate-800 dark:text-slate-100 uppercase tracking-wide group-hover:text-primary transition-colors">
                  {rel.title}
                </h4>
                <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">
                  {rel.shortDescription}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-50 dark:border-slate-900/50 flex items-center justify-between text-[10px] font-bold text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200">
                <span>Launch Tool</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
