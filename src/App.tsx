/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Header from './components/Header';
import RemitTunnel from './components/RemitTunnel';
import GhostRecapVault from './components/GhostRecapVault';
import DeveloperAcademy from './components/DeveloperAcademy';
import BusinessModel from './components/BusinessModel';
import Tribute from './components/Tribute';
import { Language, TabType } from './types';
import { translations } from './data/translations';
import { ShieldCheck, Heart, Sparkles } from 'lucide-react';

export default function App() {
  const [language, setLanguage] = useState<Language>('bn'); // Default to Bengali as requested by Bangladeshi-centric pitch, but fully supports toggle to English or Malay!
  const [activeTab, setActiveTab] = useState<TabType>('remit');

  const t = translations[language];

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 selection:bg-emerald-500/35 selection:text-emerald-300 flex flex-col justify-between">
      
      {/* Top Header */}
      <Header
        currentLanguage={language}
        setLanguage={setLanguage}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        {activeTab === 'remit' && <RemitTunnel currentLanguage={language} />}
        {activeTab === 'vault' && <GhostRecapVault currentLanguage={language} />}
        {activeTab === 'academy' && <DeveloperAcademy currentLanguage={language} />}
        {activeTab === 'business' && <BusinessModel currentLanguage={language} />}
        {activeTab === 'tribute' && <Tribute currentLanguage={language} />}
      </main>

      {/* Footer (No tech slop, humble, professional) */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-8 font-mono text-[11px] text-slate-500 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0 text-center sm:text-left">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500/60" />
            <span>© {new Date().getFullYear()} RubelBank International & GhostRecap. All rights reserved.</span>
          </div>
          <div className="flex items-center space-x-4">
            <span>Bank Negara Malaysia Registered Corridor</span>
            <span className="text-slate-700">|</span>
            <div className="flex items-center space-x-1.5 text-slate-400">
              <span>Made with</span>
              <Heart className="w-3 h-3 text-red-500 animate-pulse fill-red-500" />
              <span>for Global Migrants</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
