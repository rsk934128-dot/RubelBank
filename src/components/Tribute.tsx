/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Award, ShieldCheck, Heart, Users, Star, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface TributeProps {
  currentLanguage: Language;
}

export default function Tribute({ currentLanguage }: TributeProps) {
  const t = translations[currentLanguage];

  return (
    <div className="space-y-12 max-w-4xl mx-auto">
      
      {/* Intro Editorial Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full text-emerald-400 text-xs font-mono font-medium">
          <Heart className="w-3.5 h-3.5 text-emerald-500" />
          <span>Fintech Sovereignty & Ambition</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight font-sans">
          {t.tribute.title}
        </h2>
        <p className="text-base text-slate-300 max-w-2xl mx-auto font-medium">
          {t.tribute.subtitle}
        </p>
      </div>

      {/* Main Narrative Card */}
      <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden space-y-6">
        <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans first-letter:text-4xl first-letter:font-bold first-letter:text-emerald-400 first-letter:mr-3 first-letter:float-left">
          {t.tribute.p1}
        </p>

        <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-sans">
          {t.tribute.p2}
        </p>

        <div className="bg-emerald-500/5 border border-emerald-500/20 p-5 rounded-2xl text-center">
          <p className="text-xs sm:text-sm font-mono text-emerald-400 font-bold tracking-wide italic">
            “{t.tribute.taglineBold}”
          </p>
        </div>
      </div>

      {/* The Three Pillars Section */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-slate-200 text-center font-sans tracking-tight flex items-center justify-center space-x-2">
          <Award className="w-5 h-5 text-emerald-400" />
          <span>{t.tribute.pillars}</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pillar 1 */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg space-y-3 relative group hover:border-slate-750 transition-all">
            <div className="bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20 text-emerald-400 inline-flex">
              <Star className="w-5 h-5 text-emerald-400" />
            </div>
            <h4 className="text-sm font-bold text-slate-100">
              {t.tribute.pillar1_title}
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              {t.tribute.pillar1_desc}
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg space-y-3 relative group hover:border-slate-750 transition-all">
            <div className="bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20 text-emerald-400 inline-flex">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <h4 className="text-sm font-bold text-slate-100">
              {t.tribute.pillar2_title}
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              {t.tribute.pillar2_desc}
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg space-y-3 relative group hover:border-slate-750 transition-all">
            <div className="bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20 text-emerald-400 inline-flex">
              <Users className="w-5 h-5 text-emerald-400" />
            </div>
            <h4 className="text-sm font-bold text-slate-100">
              {t.tribute.pillar3_title}
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              {t.tribute.pillar3_desc}
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
