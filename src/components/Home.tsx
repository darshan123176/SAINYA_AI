import React, { useState, useEffect } from "react";
import { Shield, BookOpen, MessageSquare, Award, FileText, LayoutDashboard, Compass, ArrowRight } from "lucide-react";

interface HomeProps {
  setActiveTab: (tab: string) => void;
}

const MILITARY_QUOTES = [
  {
    text: "Either I will come back after hoisting the Tricolour, or I will come back wrapped in it, but I will be back for sure.",
    author: "Captain Vikram Batra, PVC",
    context: "Kargil War Hero"
  },
  {
    text: "You require to be disciplined, to be professionally competent, and to have courage, both physical and moral, to lead men.",
    author: "Field Marshal Sam Manekshaw",
    context: "First Field Marshal of India"
  },
  {
    text: "The safety, honour and welfare of your country come first, always and every time. The honour, welfare and comfort of the men you command come next. Your own ease, comfort and safety come last, always and every time.",
    author: "Field Marshal Philip Chetwode",
    context: "The Chetwode Creed (IMA Dehradun)"
  },
  {
    text: "If a man says he is not afraid of dying, he is either lying or he is a Gurkha.",
    author: "Field Marshal Sam Manekshaw",
    context: "Gurkha Regiment Tribute"
  }
];

const FAST_FACTS = [
  {
    title: "Supreme Commander",
    value: "President of India",
    desc: "The constitutional head of the Indian Armed Forces."
  },
  {
    title: "Global Standing",
    value: "2nd Largest Army",
    desc: "Indian Army is one of the largest standing volunteer armies in the world."
  },
  {
    title: "Nuclear Triad",
    value: "Fully Capable",
    desc: "India possesses land, air, and sea nuclear deterrent capabilities."
  },
  {
    title: "Joint Service",
    value: "NDA Khadakwasla",
    desc: "First tri-service academy in the world for army, navy, and air force cadets."
  }
];

export default function Home({ setActiveTab }: HomeProps) {
  const [quote, setQuote] = useState(MILITARY_QUOTES[0]);

  useEffect(() => {
    const randomIdx = Math.floor(Math.random() * MILITARY_QUOTES.length);
    setQuote(MILITARY_QUOTES[randomIdx]);
  }, []);

  return (
    <div className="space-y-8 animate-fade-in" id="home-view">
      {/* Hero Banner Section */}
      <div className="relative rounded-sm overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-slate-900 p-8 md:p-12">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-mono tracking-widest uppercase rounded-sm">
            <Shield size={14} className="animate-pulse" />
            <span>AI-POWERED DEFENCE STUDY CENTER</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase font-sans">
            SAINYA<span className="text-sky-400 font-medium">AI</span>
          </h1>
          <p className="text-base md:text-lg text-[#94a3b8] leading-relaxed">
            A comprehensive, interactive educational platform dedicated to Indian Armed Forces exam preparation, military history, and public equipment intelligence.
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <button
              onClick={() => setActiveTab("quiz")}
              className="px-6 py-3 bg-sky-500 text-slate-950 font-bold uppercase tracking-wider text-xs hover:bg-sky-400 transition-all flex items-center gap-2 cursor-pointer rounded-sm"
              id="cta-start-quiz"
            >
              <Award size={16} />
              <span>Practice Mock Quiz</span>
              <ArrowRight size={14} />
            </button>
            <button
              onClick={() => setActiveTab("chatbot")}
              className="px-6 py-3 bg-slate-900 text-slate-200 border border-slate-800 font-bold uppercase tracking-wider text-xs hover:bg-slate-800 transition-all flex items-center gap-2 cursor-pointer rounded-sm"
              id="cta-ask-ai"
            >
              <MessageSquare size={16} />
              <span>Consult SainyaAI</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quote Card */}
      <div className="p-6 rounded-sm bg-[#0f172a] border border-slate-900 relative overflow-hidden" id="quote-card">
        <div className="absolute top-4 left-4 text-6xl font-serif text-slate-800 opacity-30 pointer-events-none">“</div>
        <div className="relative z-10 pl-4 space-y-3">
          <p className="text-base md:text-lg italic text-slate-200 tracking-wide font-sans leading-relaxed">
            {quote.text}
          </p>
          <div className="flex items-center gap-2 text-xs font-mono tracking-wider">
            <span className="text-sky-400 font-bold uppercase">{quote.author}</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400 uppercase">{quote.context}</span>
          </div>
        </div>
      </div>

      {/* Service Selection Cards */}
      <div>
        <h2 className="text-sm font-mono tracking-widest text-slate-500 mb-4 flex items-center gap-2 uppercase">
          <Compass className="text-sky-400" size={16} />
          <span>Explore Service Structure</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Army Card */}
          <div 
            onClick={() => setActiveTab("army")}
            className="group cursor-pointer rounded-sm border border-slate-900 bg-[#0f172a] p-6 hover:border-emerald-500/50 hover:bg-slate-900/60 transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg group-hover:scale-110 transition-transform rounded-sm">
                陆
              </div>
              <h3 className="text-base font-bold uppercase tracking-wider text-white group-hover:text-emerald-400 transition-colors">Indian Army</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Study the land warfare branch, its command hierarchy, legendary regiments, historical campaigns, and NDA/CDS exam highlights.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-emerald-400">
              <span>Enter Army Section</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Navy Card */}
          <div 
            onClick={() => setActiveTab("navy")}
            className="group cursor-pointer rounded-sm border border-slate-900 bg-[#0f172a] p-6 hover:border-sky-500/50 hover:bg-slate-900/60 transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-lg group-hover:scale-110 transition-transform rounded-sm">
                海
              </div>
              <h3 className="text-base font-bold uppercase tracking-wider text-white group-hover:text-blue-400 transition-colors">Indian Navy</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Explore the maritime branch, fleets, stealth destroyers, deep-submersion nuclear assets, and aircraft carrier technologies.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-400">
              <span>Enter Navy Section</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Air Force Card */}
          <div 
            onClick={() => setActiveTab("airforce")}
            className="group cursor-pointer rounded-sm border border-slate-900 bg-[#0f172a] p-6 hover:border-red-500/50 hover:bg-slate-900/60 transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center font-bold text-lg group-hover:scale-110 transition-transform rounded-sm">
                空
              </div>
              <h3 className="text-base font-bold uppercase tracking-wider text-white group-hover:text-red-400 transition-colors">Indian Air Force</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Learn about supersonic fighter jets, air defense networks, strategic commands, airlift wings, and air combat doctrines.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-red-400">
              <span>Enter Air Force Section</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* Tri-Service fast facts Grid */}
      <div>
        <h2 className="text-sm font-mono tracking-widest text-slate-500 mb-4 flex items-center gap-2 uppercase">
          <BookOpen className="text-sky-400" size={16} />
          <span>Core General Knowledge</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FAST_FACTS.map((fact, idx) => (
            <div key={idx} className="p-6 rounded-sm bg-[#0f172a] border border-slate-900 space-y-2">
              <span className="text-[10px] text-sky-400 font-mono tracking-wider uppercase block">{fact.title}</span>
              <div className="text-base font-bold text-slate-100 uppercase tracking-wide">{fact.value}</div>
              <p className="text-xs text-slate-400 leading-relaxed">{fact.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
