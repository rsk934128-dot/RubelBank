/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { ShieldAlert, ShieldCheck, Cpu, RefreshCw, Key, Binary, HelpCircle } from 'lucide-react';
import { Language, TransactionSimulation } from '../types';
import { translations } from '../data/translations';

interface GhostRecapVaultProps {
  currentLanguage: Language;
}

export default function GhostRecapVault({ currentLanguage }: GhostRecapVaultProps) {
  const t = translations[currentLanguage];

  // Simulator states
  const [senderName, setSenderName] = useState<string>('Sheikh Farid');
  const [recipientName, setRecipientName] = useState<string>('Sufia Begum');
  const [amountMYR, setAmountMYR] = useState<number>(500);
  const [simulation, setSimulation] = useState<TransactionSimulation | null>(null);

  const [activeStep, setActiveStep] = useState<string>('idle');
  const [encryptedPayload, setEncryptedPayload] = useState<string>('');
  const [zkpProof, setZkpProof] = useState<string>('');

  const timeoutsRef = useRef<number[]>([]);

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const generateRandomHex = (length: number) => {
    const chars = '0123356789abcdef';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars[Math.floor(Math.random() * chars.length)];
    }
    return result;
  };

  const handleStartSimulation = () => {
    if (!senderName.trim() || !recipientName.trim() || amountMYR <= 0) return;

    setActiveStep('encrypting');
    setEncryptedPayload('Preparing keys...');
    setZkpProof('');

    // Step 1: Encrypting
    const tId1 = window.setTimeout(() => {
      const simulatedPayload = `AES-GCM-256::ENC_METADATA_KEY[${generateRandomHex(24)}]::IV[${generateRandomHex(12)}]`;
      setEncryptedPayload(simulatedPayload);
      setActiveStep('zkp_generating');

      // Step 2: ZKP Generation
      const tId2 = window.setTimeout(() => {
        const publicInputs = `HASH(MYR_BNM_AML_OK)::HASH(RECIPIENT_64_DISTRICT)::${amountMYR}_MYR`;
        const simulatedProof = `ZKP_NIZKP_v2_PROOF::PI_A[${generateRandomHex(16)}]::PI_B[${generateRandomHex(32)}]::PI_C[${generateRandomHex(16)}]`;
        setZkpProof(simulatedProof);
        setActiveStep('tunneling');

        // Step 3: Tunneling
        const tId3 = window.setTimeout(() => {
          setActiveStep('disbursing');

          // Step 4: Disbursing
          const tId4 = window.setTimeout(() => {
            setActiveStep('completed');
          }, 2000);
          timeoutsRef.current.push(tId4);

        }, 2000);
        timeoutsRef.current.push(tId3);

      }, 2000);
      timeoutsRef.current.push(tId2);

    }, 1500);
    timeoutsRef.current.push(tId1);
  };

  const handleReset = () => {
    setActiveStep('idle');
    setEncryptedPayload('');
    setZkpProof('');
  };

  return (
    <div className="space-y-12">
      {/* Intro */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full text-emerald-400 text-xs font-mono font-medium">
          <Key className="w-3.5 h-3.5 animate-pulse" />
          <span>Zero-Knowledge Proofs & Compliance</span>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-100 tracking-tight font-sans">
          {t.vaultSim.title}
        </h2>
        <p className="text-base text-slate-400">
          {t.vaultSim.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Simulator controls */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-200 border-b border-slate-800 pb-3 flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-emerald-400" />
              <span>Simulator Parameters</span>
            </h3>

            {/* Sender input */}
            <div className="space-y-2">
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
                {t.vaultSim.senderLabel}
              </label>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                disabled={activeStep !== 'idle'}
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-3 text-sm font-medium text-slate-100 focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="Sender's Name"
              />
            </div>

            {/* Recipient input */}
            <div className="space-y-2">
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
                {t.vaultSim.recipientLabel}
              </label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                disabled={activeStep !== 'idle'}
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-3 text-sm font-medium text-slate-100 focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="Recipient's Name"
              />
            </div>

            {/* Amount MYR */}
            <div className="space-y-2">
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
                {t.vaultSim.amountLabel}
              </label>
              <input
                type="number"
                value={amountMYR}
                onChange={(e) => setAmountMYR(Math.max(1, parseInt(e.target.value) || 0))}
                disabled={activeStep !== 'idle'}
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-3 text-sm font-mono text-slate-100 focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="MYR Amount"
              />
            </div>

            {/* Warning block */}
            <div className="bg-emerald-500/5 p-4 rounded-xl border border-emerald-500/10 text-xs leading-relaxed space-y-2 text-slate-300">
              <div className="flex items-center space-x-2 font-bold text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Zero-Knowledge Promise</span>
              </div>
              <p>
                GhostRecap security hides raw names and values. Traditional remittance databases log sensitive sender names over insecure networks. With GhostRecap, intermediate network routers only verify the validity of the cryptographic ZK proof.
              </p>
            </div>
          </div>

          <div className="pt-6 space-y-3">
            {activeStep === 'idle' ? (
              <button
                onClick={handleStartSimulation}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold py-3 rounded-xl transition-all shadow-lg hover:shadow-emerald-500/15 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Key className="w-4 h-4" />
                <span>{t.vaultSim.btnSimulate}</span>
              </button>
            ) : (
              <button
                onClick={handleReset}
                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-3 rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>{t.vaultSim.btnReset}</span>
              </button>
            )}
          </div>
        </div>

        {/* Console / Simulator output */}
        <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between font-mono text-xs text-slate-400 space-y-6">
          
          {/* Header */}
          <div className="flex justify-between items-center border-b border-slate-900 pb-3">
            <span className="text-slate-300 font-bold tracking-wider uppercase flex items-center gap-1.5">
              <Binary className="w-4 h-4 text-emerald-400" />
              <span>GhostRecap Cryptographic Sandbox</span>
            </span>
            <div className="flex space-x-1.5">
              <span className="w-2.5 h-2.5 bg-red-500 rounded-full"></span>
              <span className="w-2.5 h-2.5 bg-yellow-500 rounded-full"></span>
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
            </div>
          </div>

          {/* Console Output Screen */}
          <div className="flex-1 space-y-4 bg-slate-900/60 p-4 rounded-xl border border-slate-900 min-h-[220px] overflow-y-auto">
            {activeStep === 'idle' && (
              <div className="text-slate-500 flex flex-col items-center justify-center h-full py-8 text-center space-y-2">
                <HelpCircle className="w-8 h-8 text-slate-600 animate-bounce" />
                <p>{t.vaultSim.steps.idle}</p>
              </div>
            )}

            {activeStep !== 'idle' && (
              <div className="space-y-3.5">
                {/* Step indicators */}
                <div className="space-y-1.5">
                  <div className={`p-2 rounded border ${activeStep === 'encrypting' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'border-transparent text-slate-500'}`}>
                    <span>{t.vaultSim.steps.encrypting}</span>
                  </div>
                  <div className={`p-2 rounded border ${activeStep === 'zkp_generating' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'border-transparent text-slate-500'}`}>
                    <span>{t.vaultSim.steps.zkp_generating}</span>
                  </div>
                  <div className={`p-2 rounded border ${activeStep === 'tunneling' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'border-transparent text-slate-500'}`}>
                    <span>{t.vaultSim.steps.tunneling}</span>
                  </div>
                  <div className={`p-2 rounded border ${activeStep === 'disbursing' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'border-transparent text-slate-500'}`}>
                    <span>{t.vaultSim.steps.disbursing}</span>
                  </div>
                  <div className={`p-2 rounded border ${activeStep === 'completed' ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-400 font-bold' : 'border-transparent text-slate-500'}`}>
                    <span>{t.vaultSim.steps.completed}</span>
                  </div>
                </div>

                {/* Live Variables block */}
                {encryptedPayload && (
                  <div className="mt-4 bg-slate-950 p-3 rounded border border-slate-800 space-y-2">
                    <span className="text-slate-500 uppercase tracking-wider text-[10px] block font-bold text-emerald-400">{t.vaultSim.payload}</span>
                    <span className="text-slate-300 break-all text-[11px] font-mono leading-relaxed">{encryptedPayload}</span>
                  </div>
                )}

                {zkpProof && (
                  <div className="bg-slate-950 p-3 rounded border border-slate-800 space-y-2">
                    <span className="text-slate-500 uppercase tracking-wider text-[10px] block font-bold text-emerald-400">{t.vaultSim.proof}</span>
                    <span className="text-slate-300 break-all text-[11px] font-mono leading-relaxed">{zkpProof}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Success footer inside Sandbox */}
          {activeStep === 'completed' && (
            <div
              className="bg-emerald-950/40 border border-emerald-500/20 p-4 rounded-xl flex items-start space-x-3 text-slate-200 text-xs font-sans transition-all duration-300 animate-in fade-in slide-in-from-bottom-2"
            >
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-bold text-emerald-400 font-mono">ENCRYPTION TUNNEL COMPLETION</h4>
                <p>{t.vaultSim.completedText}</p>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
