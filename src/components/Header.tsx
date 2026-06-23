/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Shield, Globe, Cpu, Clock, Code } from 'lucide-react';
import { Language, TabType } from '../types';
import { translations } from '../data/translations';

interface HeaderProps {
  currentLanguage: Language;
  setLanguage: (lang: Language) => void;
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export default function Header({
  currentLanguage,
  setLanguage,
  activeTab,
  setActiveTab,
}: HeaderProps) {
  const t = translations[currentLanguage];
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    // Update UTC time nicely
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const menuItems: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'remit', label: t.nav.remit, icon: <Globe className="w-4 h-4" /> },
    { id: 'vault', label: t.nav.vault, icon: <Shield className="w-4 h-4" /> },
    { id: 'academy', label: t.nav.academy, icon: <Code className="w-4 h-4" /> },
    { id: 'business', label: t.nav.business, icon: <Cpu className="w-4 h-4" /> },
    { id: 'tribute', label: t.nav.tribute, icon: <Clock className="w-4 h-4" /> },
  ];

  return (
    <header className="border-b border-slate-800 bg-slate-950 sticky top-0 z-50 backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between py-4 space-y-4 md:space-y-0">
          
          {/* Logo & Branding */}
          <div className="flex items-center space-x-3">
            <div className="bg-emerald-600 p-2.5 rounded-xl border border-emerald-400/30 shadow-lg shadow-emerald-500/20 flex items-center justify-center">
              <Shield className="w-6 h-6 text-emerald-50 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-100 tracking-tight font-sans flex items-center gap-1.5">
                RubelBank <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20 font-mono font-medium">GLOBAL</span>
              </h1>
              <p className="text-xs text-slate-400 font-mono">{t.tagline}</p>
            </div>
          </div>

          {/* System Telemetry (Human-friendly status, no tech slop) */}
          <div className="hidden lg:flex items-center space-x-6 text-xs text-slate-400 font-mono">
            <div className="flex items-center space-x-2 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="text-slate-300 font-medium">Malaysia Tunnel Live</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              <span>{currentTime}</span>
            </div>
          </div>

          {/* Language Selector */}
          <div className="flex items-center space-x-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setLanguage('en')}
              className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-all ${
                currentLanguage === 'en'
                  ? 'bg-slate-800 text-slate-100 shadow-sm border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLanguage('ms')}
              className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-all ${
                currentLanguage === 'ms'
                  ? 'bg-slate-800 text-slate-100 shadow-sm border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Melayu
            </button>
            <button
              onClick={() => setLanguage('bn')}
              className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-all ${
                currentLanguage === 'bn'
                  ? 'bg-slate-800 text-slate-100 shadow-sm border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              বাংলা
            </button>
          </div>

        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 overflow-x-auto pb-px scrollbar-none">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
                activeTab === item.id
                  ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
                  : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-800'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

      </div>
    </header>
  );
}
