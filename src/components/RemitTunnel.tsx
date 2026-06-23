/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { ArrowRightLeft, ShieldCheck, CheckCircle2, TrendingUp, Sparkles, Send, MapPin, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface RemitTunnelProps {
  currentLanguage: Language;
}

export default function RemitTunnel({ currentLanguage }: RemitTunnelProps) {
  const t = translations[currentLanguage];
  
  // States for calculator
  const [sendAmount, setSendAmount] = useState<number>(1000);
  const [recipientGets, setRecipientGets] = useState<number>(27308);
  const [rate, setRate] = useState<number>(27.42); // Real-world-like rate
  const [fee] = useState<number>(4.00); // Super low flat fee in MYR
  const [calcMode, setCalcMode] = useState<'MYR_TO_BDT' | 'BDT_TO_MYR'>('MYR_TO_BDT');
  const [isCalculated, setIsCalculated] = useState<boolean>(true);
  const [isTransferring, setIsTransferring] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(-1);

  const timeoutsRef = useRef<number[]>([]);

  // Track values in refs to keep the rate effect simple and avoid circular updates
  const calcModeRef = useRef(calcMode);
  const sendAmountRef = useRef(sendAmount);
  const recipientGetsRef = useRef(recipientGets);

  useEffect(() => {
    calcModeRef.current = calcMode;
    sendAmountRef.current = sendAmount;
    recipientGetsRef.current = recipientGets;
  }, [calcMode, sendAmount, recipientGets]);

  // Sync inputs on rate changes
  useEffect(() => {
    if (calcModeRef.current === 'MYR_TO_BDT') {
      const net = Math.max(0, sendAmountRef.current - fee);
      setRecipientGets(Math.round(net * rate * 100) / 100);
    } else {
      const net = recipientGetsRef.current / rate;
      setSendAmount(Math.round((net + fee) * 100) / 100);
    }
  }, [rate, fee]);

  const handleMyrChange = (val: number) => {
    setSendAmount(val);
    const net = Math.max(0, val - fee);
    const bdt = Math.round(net * rate * 100) / 100;
    setRecipientGets(bdt);
  };

  const handleBdtChange = (val: number) => {
    setRecipientGets(val);
    const net = val / rate;
    const myr = Math.round((net + fee) * 100) / 100;
    setSendAmount(myr);
  };

  // Let rate fluctuate slightly for high-fidelity realism
  useEffect(() => {
    const interval = setInterval(() => {
      setRate((prev) => {
        const variance = (Math.random() - 0.5) * 0.04;
        return Math.round((prev + variance) * 100) / 100;
      });
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  // Cleanup all timeouts on unmount
  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const pipelineSteps = [
    { title: "Initiator in Malaysia", desc: "MYR deposited via digital portal or local agent node." },
    { title: "Kuala Lumpur Hub Compliance", desc: "Verifying sender credentials under Bank Negara Malaysia guidelines." },
    { title: "GhostRecap Security Pipe", desc: "Zero-knowledge proof validation encrypts payload and payee metadata." },
    { title: "Dhaka Clearing Tunnel", desc: "Verifying secure payload with Bangladesh Bank settlement codes." },
    { title: "64-District Agent Node", desc: "Funds credited to recipient's mobile wallet or local partner cashout." },
  ];

  const startPipelineDemo = () => {
    if (isTransferring) return;
    setIsTransferring(true);
    setCurrentStep(0);

    const runStep = (step: number) => {
      if (step >= pipelineSteps.length) {
        const tId = window.setTimeout(() => {
          setIsTransferring(false);
          setCurrentStep(-1);
        }, 3000);
        timeoutsRef.current.push(tId);
        return;
      }
      setCurrentStep(step);
      const tId = window.setTimeout(() => {
        runStep(step + 1);
      }, 2500);
      timeoutsRef.current.push(tId);
    };

    runStep(0);
  };

  return (
    <div className="space-y-12">
      {/* Intro Section */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full text-emerald-400 text-xs font-mono font-medium">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Malaysia-Bangladesh Corridor</span>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-100 tracking-tight font-sans">
          {t.calculator.title}
        </h2>
        <p className="text-base text-slate-400">
          {t.calculator.subtitle}
        </p>
      </div>

      {/* Calculator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Interactive Calculator */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="space-y-6">
            
            {/* Mode Switcher */}
            <div className="grid grid-cols-2 p-1 bg-slate-950 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setCalcMode('MYR_TO_BDT')}
                className={`py-2 text-xs font-mono font-bold rounded-lg transition-all ${
                  calcMode === 'MYR_TO_BDT'
                    ? 'bg-emerald-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Send MYR (Malaysia)
              </button>
              <button
                type="button"
                onClick={() => setCalcMode('BDT_TO_MYR')}
                className={`py-2 text-xs font-mono font-bold rounded-lg transition-all ${
                  calcMode === 'BDT_TO_MYR'
                    ? 'bg-emerald-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Receive BDT (Bangladesh)
              </button>
            </div>

            {calcMode === 'MYR_TO_BDT' ? (
              <>
                {/* Input MYR */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
                    {t.calculator.youSend}
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={sendAmount}
                      onChange={(e) => handleMyrChange(Math.max(0, parseFloat(e.target.value) || 0))}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-3.5 text-2xl font-bold font-mono text-slate-100 focus:outline-none transition-all"
                      placeholder="0.00"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 font-mono font-bold text-slate-400 bg-slate-900 px-3 py-1 rounded-lg border border-slate-800 text-sm">
                      MYR
                    </span>
                  </div>
                </div>

                {/* Middle Rate Ticker with Swap Action */}
                <div className="relative flex justify-center py-2">
                  <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="w-full border-t border-slate-800/80"></div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCalcMode('BDT_TO_MYR')}
                    className="relative flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 px-4 py-1.5 rounded-full border border-slate-800 text-xs text-slate-300 font-mono transition-all cursor-pointer group"
                    title="Click to Swap Direction"
                  >
                    <ArrowRightLeft className="w-3.5 h-3.5 text-emerald-400 group-hover:rotate-180 transition-transform duration-300" />
                    <span>1 MYR = <strong className="text-emerald-400 font-bold">{rate}</strong> BDT</span>
                    <span className="inline-flex items-center text-[10px] text-emerald-500 font-bold">
                      <TrendingUp className="w-3 h-3 ml-0.5" />
                      Live
                    </span>
                  </button>
                </div>

                {/* Output BDT */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
                    {t.calculator.recipientGets}
                  </label>
                  <div className="relative">
                    <div className="w-full bg-slate-950/60 border border-slate-800/80 rounded-xl px-4 py-3.5 text-2xl font-bold font-mono text-emerald-400 flex items-center justify-between">
                      <span>{recipientGets.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                      <span className="font-mono font-bold text-slate-400 bg-slate-900 px-3 py-1 rounded-lg border border-slate-800 text-sm">
                        BDT
                      </span>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Input BDT */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
                    Recipient Receives (BDT)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={recipientGets}
                      onChange={(e) => handleBdtChange(Math.max(0, parseFloat(e.target.value) || 0))}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-3.5 text-2xl font-bold font-mono text-slate-100 focus:outline-none transition-all"
                      placeholder="0.00"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 font-mono font-bold text-slate-400 bg-slate-900 px-3 py-1 rounded-lg border border-slate-800 text-sm">
                      BDT
                    </span>
                  </div>
                </div>

                {/* Middle Rate Ticker with Swap Action */}
                <div className="relative flex justify-center py-2">
                  <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="w-full border-t border-slate-800/80"></div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCalcMode('MYR_TO_BDT')}
                    className="relative flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 px-4 py-1.5 rounded-full border border-slate-800 text-xs text-slate-300 font-mono transition-all cursor-pointer group"
                    title="Click to Swap Direction"
                  >
                    <ArrowRightLeft className="w-3.5 h-3.5 text-emerald-400 group-hover:rotate-180 transition-transform duration-300" />
                    <span>1 MYR = <strong className="text-emerald-400 font-bold">{rate}</strong> BDT</span>
                    <span className="inline-flex items-center text-[10px] text-emerald-500 font-bold">
                      <TrendingUp className="w-3 h-3 ml-0.5" />
                      Live
                    </span>
                  </button>
                </div>

                {/* Output MYR */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
                    Required Send Amount (MYR)
                  </label>
                  <div className="relative">
                    <div className="w-full bg-slate-950/60 border border-slate-800/80 rounded-xl px-4 py-3.5 text-2xl font-bold font-mono text-emerald-400 flex items-center justify-between">
                      <span>{sendAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                      <span className="font-mono font-bold text-slate-400 bg-slate-900 px-3 py-1 rounded-lg border border-slate-800 text-sm">
                        MYR
                      </span>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Quick Estimate Presets */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                Quick Estimate Presets
              </span>
              <div className="grid grid-cols-4 gap-2">
                {calcMode === 'MYR_TO_BDT' ? (
                  [500, 1000, 2000, 5000].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => handleMyrChange(amt)}
                      className={`py-1.5 px-1 text-xs font-mono rounded border transition-all cursor-pointer ${
                        sendAmount === amt
                          ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      {amt} MYR
                    </button>
                  ))
                ) : (
                  [10000, 25000, 50000, 100000].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => handleBdtChange(amt)}
                      className={`py-1.5 px-1 text-[11px] font-mono rounded border transition-all cursor-pointer ${
                        recipientGets === amt
                          ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      {amt.toLocaleString()} ৳
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Cost Transparency Breakdown */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3.5 text-xs font-mono">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">{t.calculator.transferFee}</span>
                <span className="text-slate-200 font-medium">{fee.toFixed(2)} MYR</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">{t.calculator.exchangeRate}</span>
                <span className="text-slate-200 font-medium">1 MYR = {rate} BDT</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">{t.calculator.payoutSpeed}</span>
                <span className="text-emerald-400 font-medium flex items-center">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                  {t.calculator.instant}
                </span>
              </div>
              <div className="border-t border-slate-850 pt-3 flex justify-between items-center text-sm font-bold">
                <span className="text-slate-300">{t.calculator.totalToPay}</span>
                <span className="text-slate-100">{sendAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })} MYR</span>
              </div>
            </div>

            {/* Promo Text */}
            <div className="text-center text-[11px] font-mono text-emerald-400 bg-emerald-500/5 py-2 rounded-lg border border-emerald-500/10">
              ⚡ {t.calculator.guaranteedText}
            </div>

            {/* Submit Transfer Button */}
            <button
              onClick={startPipelineDemo}
              disabled={isTransferring || sendAmount <= 0}
              className="w-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-slate-950 font-bold py-3.5 rounded-xl transition-all shadow-lg hover:shadow-emerald-500/20 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Send className="w-4 h-4 text-slate-950" />
              <span>{isTransferring ? "Processing Transaction..." : t.calculator.initiateBtn}</span>
            </button>

            {/* Live Corridor Estimation Table / Savings Matrix */}
            <div className="border-t border-slate-800/80 pt-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                  Live Corridor Estimation Table
                </span>
                <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/10">
                  Zero Spread
                </span>
              </div>
              <div className="bg-slate-950 rounded-xl border border-slate-850 overflow-hidden">
                <table className="w-full text-left border-collapse text-[11px] font-mono">
                  <thead>
                    <tr className="bg-slate-900/60 border-b border-slate-850 text-slate-400">
                      <th className="py-2 px-3">Send Amount</th>
                      <th className="py-2 px-3">Recipient Receives</th>
                      <th className="py-2 px-3 text-right text-emerald-400">vs Bank Savings</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850 text-slate-300">
                    {[500, 1000, 2500].map((amt) => {
                      const net = Math.max(0, amt - fee);
                      const bdtVal = Math.round(net * rate);
                      
                      // Bank: rate is 3% lower, fee is 15 MYR
                      const bankNet = Math.max(0, amt - 15);
                      const bankRate = rate * 0.97;
                      const bankBdt = Math.round(bankNet * bankRate);
                      const savings = Math.max(0, bdtVal - bankBdt);

                      return (
                        <tr key={amt} className="hover:bg-slate-900/20 transition-colors">
                          <td className="py-2 px-3 font-semibold">{amt} MYR</td>
                          <td className="py-2 px-3 text-slate-100">{bdtVal.toLocaleString()} BDT</td>
                          <td className="py-2 px-3 text-right text-emerald-400 font-bold">+{savings.toLocaleString()} ৳</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Disclaimer */}
            <p className="text-[10px] text-center text-slate-500 font-mono leading-relaxed">
              {t.calculator.calculatorDisclaimer}
            </p>

          </div>
        </div>

        {/* Right Side: Interactive Remittance Flow Pipeline */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-200">
              {isTransferring ? "Remittance In-Transit (ক্রিপ্টোগ্রাফিক টানেল ট্র্যাকিং)" : "Interactive Remittance Tunnel Map"}
            </h3>
            {isTransferring && (
              <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full border border-emerald-500/20 font-mono animate-pulse">
                Active Tunnel
              </span>
            )}
          </div>

          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            Witness how the RubelBank corridor operates under the compliance guidelines of both Bank Negara Malaysia (BNM) and Bangladesh Bank. Below is our real-time, zero-knowledge metadata processing pipeline.
          </p>

          {/* Graphical Pipeline Map */}
          <div className="relative pl-6 sm:pl-8 space-y-6 border-l border-slate-800">
            {pipelineSteps.map((step, idx) => {
              const isActive = idx === currentStep;
              const isPast = idx < currentStep && currentStep !== -1;
              const isPending = idx > currentStep;

              return (
                <div key={idx} className="relative group transition-all">
                  {/* Indicator Dot */}
                  <div
                    className={`absolute -left-[31px] sm:-left-[39px] w-6 h-6 rounded-full border flex items-center justify-center text-xs font-mono font-bold transition-all ${
                      isActive
                        ? 'bg-emerald-500 border-emerald-400 text-slate-950 scale-125 shadow-lg shadow-emerald-500/30'
                        : isPast
                        ? 'bg-slate-950 border-emerald-500 text-emerald-400'
                        : 'bg-slate-950 border-slate-800 text-slate-500'
                    }`}
                  >
                    {isPast ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : idx + 1}
                  </div>

                  {/* Step Info */}
                  <div
                    className={`p-4 rounded-xl border transition-all ${
                      isActive
                        ? 'bg-emerald-500/5 border-emerald-500/30 shadow-md'
                        : 'bg-slate-950/40 border-slate-950'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <h4
                        className={`text-sm font-bold transition-colors ${
                          isActive ? 'text-emerald-400' : 'text-slate-200'
                        }`}
                      >
                        {step.title}
                      </h4>
                      {isActive && (
                        <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/20 uppercase tracking-widest animate-pulse">
                          Processing
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Success Banner */}
          {currentStep === pipelineSteps.length - 1 && (
            <div
              className="bg-emerald-950/40 border border-emerald-500/30 p-4 rounded-xl flex items-start space-x-3 transition-all duration-300 animate-in fade-in slide-in-from-bottom-2"
            >
              <div className="bg-emerald-500/20 p-2 rounded-lg text-emerald-400">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-100 uppercase tracking-wider">
                  Remittance Settled
                </h4>
                <p className="text-xs text-slate-300 mt-1">
                  The remittance has been fully paid out in Bangladesh. Recipient gets: <strong className="text-emerald-400">{recipientGets.toLocaleString()} BDT</strong>. No metadata leaked, completely transparent!
                </p>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Feature stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex items-center space-x-4">
          <div className="bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20 text-emerald-400">
            <ArrowRightLeft className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-xs text-slate-400 font-mono uppercase tracking-wider">Guaranteed Margins</h4>
            <p className="text-base font-bold text-slate-100 mt-0.5">Real-time locks, zero padding</p>
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex items-center space-x-4">
          <div className="bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20 text-emerald-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-xs text-slate-400 font-mono uppercase tracking-wider">Compliant with BNM & BB</h4>
            <p className="text-base font-bold text-slate-100 mt-0.5">100% legal white-channel</p>
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex items-center space-x-4">
          <div className="bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20 text-emerald-400">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-xs text-slate-400 font-mono uppercase tracking-wider">64 Districts Cashout</h4>
            <p className="text-base font-bold text-slate-100 mt-0.5">Instant mobile & agent delivery</p>
          </div>
        </div>
      </div>

    </div>
  );
}
