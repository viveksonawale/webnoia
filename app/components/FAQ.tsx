"use client";

import Link from "next/link";
import { useState } from "react";
import { FAQ_ITEMS } from "../data/mockData";

export interface FAQProps {
  readonly className?: string;
}

export default function FAQ({ className = "" }: FAQProps) {
  const [activeId, setActiveId] = useState<string>(FAQ_ITEMS[0]?.id ?? "");

  const toggleItem = (id: string) => {
    setActiveId((prev) => (prev === id ? "" : id));
  };

  const activeFaq =
    FAQ_ITEMS.find((item) => item.id === activeId) ?? FAQ_ITEMS[0];

  return (
    <section
      id="faq"
      className={`relative w-full pt-6 md:pt-10 pb-8 md:pb-12 bg-brand-white border-y border-brand-border/40 overflow-hidden ${className}`}
    >
      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-10 md:mb-15">
          <div className="mb-6 flex justify-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-jade/10 border border-brand-jade/20 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-jade font-display">
              <svg className="w-3.5 h-3.5 text-brand-jade" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                <line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
              FAQ
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-dark tracking-tight mb-4 font-display">
            Frequently Asked{" "}
            <span className="font-serif italic font-medium text-brand-jade">
              Questions.
            </span>
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-md mx-auto font-sans">
            Instant answers about our design process, timelines, and deliverables.
          </p>
        </div>

        {/* =========================================================
            MOBILE ACCORDION VIEW (< lg breakpoint)
            ========================================================= */}
        <div className="block lg:hidden space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = activeId === item.id;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-white border-brand-jade/50 shadow-md shadow-brand-jade/10"
                    : "bg-white/80 border-brand-border"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="w-full p-4.5 flex items-center justify-between text-left gap-3 cursor-pointer select-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-7 w-7 shrink-0 rounded-full flex items-center justify-center text-xs font-bold font-display transition-colors duration-300 ${
                        isOpen
                          ? "bg-brand-jade text-white"
                          : "bg-jade-whisper text-brand-jade"
                      }`}
                    >
                      Q
                    </div>
                    <span
                      className={`text-sm font-semibold font-display transition-colors duration-300 ${
                        isOpen ? "text-brand-jade" : "text-brand-dark"
                      }`}
                    >
                      {item.question}
                    </span>
                  </div>

                  {/* Morphing Toggle Indicator: Plus (+) to Close (✕) via 45deg rotation */}
                  <span
                    className={`shrink-0 h-7 w-7 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "bg-brand-jade text-white rotate-45 scale-105"
                        : "bg-jade-whisper text-brand-jade rotate-0 scale-100"
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* Mobile Expandable Smooth Dropdown */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 pt-1 border-t border-brand-border/40 text-xs sm:text-sm text-gray-600 leading-relaxed font-sans bg-gray-50/50">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          {/* Mobile CTA */}
          <div className="mt-6 p-4 rounded-2xl bg-white border border-brand-border flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
            <span className="text-xs text-gray-500 font-medium font-sans text-center sm:text-left">
              Have more questions?
            </span>
            <Link
              href="/schedule"
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-jade text-white text-xs sm:text-sm font-semibold font-display shadow-[0_4px_16px_rgba(20,92,82,0.25)] hover:shadow-[0_6px_24px_rgba(20,92,82,0.35)] hover:bg-[#0f463e] transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] cursor-pointer"
            >
              <span>Book a consultation</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-white/30">
                <svg
                  className="h-3 w-3 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </Link>
          </div>
        </div>

        {/* =========================================================
            DESKTOP SIDE-BY-SIDE CHAT VIEW (>= lg breakpoint)
            ========================================================= */}
        <div className="hidden lg:grid grid-cols-12 gap-6 items-start">
          {/* Left: Questions List */}
          <div className="col-span-5 flex flex-col gap-3">
            {FAQ_ITEMS.map((item) => {
              const isActive = activeId === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`group relative w-full p-4 md:p-5 text-left rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between gap-3 ${
                    isActive
                      ? "bg-brand-jade text-white border-brand-jade shadow-lg shadow-brand-jade/15 -translate-y-0.5"
                      : "bg-white/90 text-brand-dark border-brand-border hover:border-brand-jade/40 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-7 w-7 shrink-0 rounded-full flex items-center justify-center text-xs font-bold font-display ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-jade-whisper text-brand-jade"
                      }`}
                    >
                      Q
                    </div>

                    <span className="text-sm font-semibold leading-snug font-display">
                      {item.question}
                    </span>
                  </div>

                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    className={`shrink-0 transition-transform duration-300 ${
                      isActive
                        ? "translate-x-1"
                        : "opacity-40 group-hover:opacity-100"
                    }`}
                  >
                    <path
                      d="M5 3L9 7L5 11"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              );
            })}
          </div>

          {/* Right: Answer Chat Window */}
          <div className="col-span-7">
            <div className="bg-white border border-brand-border rounded-3xl p-6 md:p-8 shadow-xl shadow-gray-200/50 backdrop-blur-md relative overflow-hidden">
              {/* Chat Thread Header */}
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-brand-border/60">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-brand-jade text-white font-bold text-xs font-display">
                    W
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-brand-dark uppercase tracking-wider font-display">
                      Webnoia Support
                    </h3>
                    <p className="text-[11px] text-gray-400 font-sans">
                      Online • Replies instantly
                    </p>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-full bg-jade-whisper text-[10px] font-semibold tracking-wider uppercase text-brand-jade font-display">
                  Verified Response
                </span>
              </div>

              {/* Chat Messages */}
              <div className="space-y-4">
                {/* User Side Question */}
                <div className="flex justify-end">
                  <div className="max-w-[85%] bg-brand-jade text-white p-4 rounded-2xl rounded-tr-xs text-xs md:text-sm leading-relaxed shadow-xs font-sans">
                    {activeFaq?.question}
                  </div>
                </div>

                {/* Agency Side Answer */}
                <div className="flex justify-start gap-3 items-start pt-2">
                  <div className="h-7 w-7 rounded-full bg-jade-whisper border border-brand-border text-brand-jade flex items-center justify-center font-bold text-xs shrink-0 mt-1 font-display">
                    W
                  </div>
                  <div className="max-w-[85%] bg-gray-50 border border-brand-border/80 text-brand-dark p-4 md:p-5 rounded-2xl rounded-tl-xs text-xs md:text-sm leading-relaxed font-sans">
                    {activeFaq?.answer}
                  </div>
                </div>
              </div>

              {/* Chat Footer Accent */}
              <div className="mt-8 pt-5 border-t border-brand-border/60 flex items-center justify-between text-xs sm:text-sm text-gray-500 font-sans">
                <span className="font-medium text-gray-600">Have more questions ?</span>
                <Link
                  href="/schedule"
                  className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-jade text-white text-xs sm:text-sm font-semibold font-display shadow-[0_4px_16px_rgba(20,92,82,0.25)] hover:shadow-[0_6px_24px_rgba(20,92,82,0.35)] hover:bg-[#0f463e] transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] cursor-pointer"
                >
                  <span>Book a consultation</span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-white/30">
                    <svg
                      className="h-3 w-3 text-white"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}