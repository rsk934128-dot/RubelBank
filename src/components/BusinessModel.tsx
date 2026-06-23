/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { DollarSign, ShieldAlert, Layers, MapPin, Network, TrendingUp, Sparkles, HelpCircle } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface BusinessModelProps {
  currentLanguage: Language;
}

export default function BusinessModel({ currentLanguage }: BusinessModelProps) {
  const t = translations[currentLanguage];

  const stats = [
    { label: t.business.metrics.activeUsers, value: "1.2M+" },
    { label: t.business.metrics.districts, value: "64 Districts" },
    { label: t.business.metrics.savings, value: "50% Savings" },
    { label: t.business.metrics.speed, value: "Under 2 Mins" },
  ];

  const revStreams = [
    {
      title: "Transaction Fees",
      desc: t.business.rev_desc.fees,
      tag: "50% Savings",
    },
    {
      title: "Sustainable Micro-Credit",
      desc: t.business.rev_desc.micro,
      tag: "Fair Rates",
    },
    {
      title: "SME Premium Subscriptions",
      desc: t.business.rev_desc.sub,
      tag: "B2B SaaS",
    },
    {
      title: "B2B Fintech API Licensing",
      desc: t.business.rev_desc.api,
      tag: "Infrastructure",
    },
  ];

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full text-emerald-400 text-xs font-mono font-medium">
          <DollarSign className="w-3.5 h-3.5" />
          <span>Sovereign FinTech Unit Economics</span>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-100 tracking-tight font-sans">
          {t.business.title}
        </h2>
        <p className="text-base text-slate-400">
          {t.business.subtitle}
        </p>
      </div>

      {/* Metrics Banner */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-slate-900 border border-slate-800 p-5 rounded-2xl text-center space-y-1 shadow-lg relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-emerald-500/10 transition-all"></div>
            <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono tracking-tight">
              {stat.value}
            </p>
            <p className="text-xs text-slate-400 font-sans leading-relaxed font-medium">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Main Grid content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column: Revenue details */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <h3 className="text-lg font-bold text-slate-200 border-b border-slate-800 pb-3 flex items-center space-x-2">
            <Layers className="w-5 h-5 text-emerald-400" />
            <span>{t.business.revStreams}</span>
          </h3>

          <div className="space-y-4 font-sans">
            {revStreams.map((stream, idx) => (
              <div
                key={idx}
                className="bg-slate-950 p-4 rounded-xl border border-slate-850 hover:border-slate-800 transition-all flex items-start space-x-3"
              >
                <div className="bg-emerald-500/10 text-emerald-400 text-xs px-2 py-1 rounded font-mono font-bold uppercase tracking-wider shrink-0 mt-0.5">
                  {stream.tag}
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-200">
                    {stream.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {stream.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: Hybrid Network Map Visualizer */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6 flex flex-col justify-between h-full">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-200 border-b border-slate-800 pb-3 flex items-center space-x-2">
              <Network className="w-5 h-5 text-emerald-400" />
              <span>{t.business.hybridTitle}</span>
            </h3>

            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              {t.business.hybridBody}
            </p>
          </div>

          {/* Graphical Representation of Hybrid network node routing */}
          <div className="bg-slate-950 p-5 rounded-xl border border-slate-850 space-y-6 relative overflow-hidden mt-6">
            <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none"></div>

            <div className="flex items-center justify-between text-xs font-mono relative">
              <div className="text-center space-y-1">
                <span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">MALAYSIA HUB</span>
                <p className="text-[10px] text-slate-500">Kuala Lumpur Node</p>
              </div>

              {/* Animated connecting line */}
              <div className="flex-1 px-4 relative flex items-center">
                <div className="w-full h-0.5 bg-slate-850"></div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-emerald-400 animate-ping"></div>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-emerald-400"></div>
              </div>

              <div className="text-center space-y-1">
                <span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">BANGLADESH CORRIDOR</span>
                <p className="text-[10px] text-slate-500">Dhaka Secure Gateway</p>
              </div>
            </div>

            {/* Local cashout grid to represent 64 districts */}
            <div className="border-t border-slate-900 pt-4 space-y-2">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">
                64 Districts Hybrid Agent Network
              </span>
              
              <div className="grid grid-cols-4 gap-2 text-[10px] font-mono text-slate-400">
                <div className="bg-slate-900 p-2 rounded border border-slate-800 text-center text-slate-300 font-medium">Dhaka</div>
                <div className="bg-slate-900 p-2 rounded border border-slate-800 text-center text-slate-300 font-medium">Sylhet</div>
                <div className="bg-slate-900 p-2 rounded border border-slate-800 text-center text-slate-300 font-medium">Chittagong</div>
                <div className="bg-slate-900 p-2 rounded border border-slate-800 text-center text-slate-300 font-medium">Rajshahi</div>
                <div className="bg-slate-900 p-2 rounded border border-slate-800 text-center text-slate-300 font-medium">Khulna</div>
                <div className="bg-slate-900 p-2 rounded border border-slate-800 text-center text-slate-300 font-medium">Barisal</div>
                <div className="bg-slate-900 p-2 rounded border border-slate-800 text-center text-slate-300 font-medium">Rangpur</div>
                <div className="bg-slate-900 p-2 rounded border border-slate-800 text-center text-slate-300 font-medium">Mymensingh</div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
