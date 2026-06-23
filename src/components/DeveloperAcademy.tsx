/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BookOpen, Award, CheckCircle, HelpCircle, ArrowRight, ArrowLeft, RefreshCw, Star, ShieldCheck } from 'lucide-react';
import { Language, AcademyModule } from '../types';
import { translations, academyModules } from '../data/translations';

interface DeveloperAcademyProps {
  currentLanguage: Language;
}

export default function DeveloperAcademy({ currentLanguage }: DeveloperAcademyProps) {
  const t = translations[currentLanguage];

  // Learning States
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);
  const [currentLessonIndex, setCurrentLessonIndex] = useState<number>(0);
  const [showQuiz, setShowQuiz] = useState<boolean>(false);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState<boolean>(false);
  const [certifiedName, setCertifiedName] = useState<string>('');
  const [hasCertificate, setHasCertificate] = useState<boolean>(false);
  const [certificateClaimed, setCertificateClaimed] = useState<boolean>(false);
  const [certificateId, setCertificateId] = useState<string>('');

  // Find currently selected module
  const currentModule = academyModules.find((m) => m.id === selectedModuleId);

  const startModule = (id: string) => {
    setSelectedModuleId(id);
    setCurrentLessonIndex(0);
    setShowQuiz(false);
    setUserAnswers({});
    setShowResults(false);
    setHasCertificate(false);
    setCertificateClaimed(false);
    setCertificateId('');
  };

  const handleNext = () => {
    if (!currentModule) return;
    if (currentLessonIndex < currentModule.lessons.length - 1) {
      setCurrentLessonIndex((prev) => prev + 1);
    } else {
      setShowQuiz(true);
    }
  };

  const handleBack = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex((prev) => prev - 1);
    } else {
      setSelectedModuleId(null);
    }
  };

  const selectAnswer = (questionId: number, optionIdx: number) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: optionIdx,
    }));
  };

  const submitQuizAnswers = () => {
    if (!currentModule) return;
    setShowResults(true);
    
    // Check if score is perfect to allow certificate
    const allCorrect = currentModule.quiz.every(
      (q) => userAnswers[q.id] === q.correctIndex
    );
    if (allCorrect) {
      setHasCertificate(true);
      setCertificateId(`RB-${Math.floor(100000 + Math.random() * 900000)}`);
    }
  };

  return (
    <div className="space-y-12">
      {/* Intro Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full text-emerald-400 text-xs font-mono font-medium">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Interactive Academy Hub</span>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-100 tracking-tight font-sans">
          {t.academy.title}
        </h2>
        <p className="text-base text-slate-400">
          {t.academy.subtitle}
        </p>
      </div>

      {!selectedModuleId ? (
        /* Course Grid List */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {academyModules.map((mod) => (
            <div
              key={mod.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between hover:border-slate-700 transition-all group"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="bg-slate-850 px-2.5 py-1 rounded border border-slate-800 text-slate-400">
                    {t.academy.duration}: {mod.duration}
                  </span>
                  <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded">
                    {t.academy.level}: {mod.level}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">
                  {mod.title[currentLanguage] || mod.title['en']}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  {mod.description[currentLanguage] || mod.description['en']}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-850 mt-6">
                <button
                  onClick={() => startModule(mod.id)}
                  className="w-full bg-slate-800 hover:bg-slate-750 text-slate-200 font-bold py-2.5 rounded-xl transition-all flex items-center justify-center space-x-2 text-sm cursor-pointer"
                >
                  <span>{t.academy.startLesson}</span>
                  <ArrowRight className="w-4 h-4 text-slate-300" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Lesson Viewer & Quiz Portal */
        <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
          
          {/* Header row */}
          <div className="flex justify-between items-center border-b border-slate-800 pb-4">
            <button
              onClick={handleBack}
              className="text-xs font-mono text-slate-400 hover:text-slate-200 flex items-center space-x-1.5 focus:outline-none"
            >
              <ArrowLeft className="w-4 h-4 text-slate-400" />
              <span>{t.academy.backToLessons}</span>
            </button>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-500/5 px-2.5 py-1 rounded border border-emerald-500/15 font-bold uppercase">
              {currentModule?.title?.[currentLanguage] || currentModule?.title?.['en']}
            </span>
          </div>

          {!showQuiz ? (
            /* Current Lesson Details */
            <div className="space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-mono text-slate-500 uppercase tracking-widest block font-bold">
                  Lesson {currentLessonIndex + 1} of {currentModule?.lessons?.length || 0}
                </span>
                <h3 className="text-xl font-bold text-slate-100">
                  {currentModule?.lessons?.[currentLessonIndex]?.title?.[currentLanguage] || currentModule?.lessons?.[currentLessonIndex]?.title?.['en']}
                </h3>
              </div>

              <div className="bg-slate-950 p-6 rounded-xl border border-slate-850 leading-relaxed text-sm text-slate-300 font-sans space-y-4">
                <p className="whitespace-pre-line">
                  {currentModule?.lessons?.[currentLessonIndex]?.content?.[currentLanguage] || currentModule?.lessons?.[currentLessonIndex]?.content?.['en']}
                </p>
              </div>

              {/* Progress and controls */}
              <div className="flex justify-between items-center pt-4">
                <button
                  onClick={handleBack}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-200 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  onClick={handleNext}
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer"
                >
                  <span>{currentLessonIndex < (currentModule?.lessons?.length || 0) - 1 ? t.academy.nextLesson : t.academy.quizTime}</span>
                  <ArrowRight className="w-4 h-4 text-slate-950" />
                </button>
              </div>
            </div>
          ) : (
            /* Quiz section */
            <div className="space-y-8">
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
                  <HelpCircle className="w-5 h-5 text-emerald-400 animate-pulse" />
                  <span>{t.academy.quizTime}</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Answer all questions correctly to claim your Fintech Security Badge.
                </p>
              </div>

              <div className="space-y-6">
                {currentModule?.quiz?.map((q, idx) => {
                  const selectedOpt = userAnswers[q.id];
                  const isCorrect = selectedOpt === q.correctIndex;

                  return (
                    <div key={q.id} className="bg-slate-950/60 border border-slate-850 p-5 rounded-xl space-y-4">
                      <h4 className="text-sm font-bold text-slate-200 leading-relaxed font-sans">
                        {idx + 1}. {q.question[currentLanguage] || q.question['en']}
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans">
                        {(q.options[currentLanguage] || q.options['en'])?.map((opt: string, optIdx: number) => {
                          const isSelected = selectedOpt === optIdx;

                          return (
                            <button
                              key={optIdx}
                              onClick={() => selectAnswer(q.id, optIdx)}
                              disabled={showResults}
                              className={`text-left p-3.5 rounded-xl text-xs font-medium border transition-all ${
                                isSelected
                                  ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 font-bold'
                                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                              } disabled:opacity-85 disabled:cursor-not-allowed`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {/* Explanation Feedback */}
                      {showResults && (
                        <div
                          className={`p-3.5 rounded-lg border text-xs font-sans ${
                            isCorrect
                              ? 'bg-emerald-950/40 border-emerald-500/30 text-slate-200'
                              : 'bg-red-950/30 border-red-500/20 text-slate-300'
                          }`}
                        >
                          <p className="font-bold flex items-center space-x-1">
                            {isCorrect ? (
                              <span className="text-emerald-400 flex items-center gap-1">✔ {t.academy.correctFeedback}</span>
                            ) : (
                              <span className="text-red-400">❌ {t.academy.incorrectFeedback}</span>
                            )}
                          </p>
                          <p className="mt-1.5 text-slate-400 leading-relaxed">
                            {q.explanation[currentLanguage] || q.explanation['en']}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                <button
                  onClick={() => {
                    setShowQuiz(false);
                    setShowResults(false);
                  }}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-200 rounded-lg text-xs font-bold transition-all cursor-pointer"
                >
                  Back to Lessons
                </button>

                {!showResults ? (
                  <button
                    onClick={submitQuizAnswers}
                    disabled={Object.keys(userAnswers).length < (currentModule?.quiz?.length || 0)}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-slate-950 rounded-lg text-xs font-bold transition-all cursor-pointer"
                  >
                    {t.academy.submitQuiz}
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setShowResults(false);
                      setUserAnswers({});
                      setHasCertificate(false);
                      setCertificateId('');
                    }}
                    className="px-5 py-2.5 bg-slate-800 hover:bg-slate-750 text-slate-200 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4 text-slate-300" />
                    <span>{t.academy.tryAgain}</span>
                  </button>
                )}
              </div>

              {/* Certificate Award section */}
              {showResults && hasCertificate && (
                <div className="mt-8 bg-gradient-to-br from-slate-900 to-slate-950 border-2 border-emerald-500/40 p-6 rounded-2xl relative overflow-hidden text-center space-y-6">
                  {/* Decorative element */}
                  <div className="absolute -top-12 -left-12 w-40 h-40 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
                  <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

                  <div className="flex flex-col items-center space-y-2">
                    <div className="bg-emerald-500/10 p-3 rounded-full border border-emerald-500/30 text-emerald-400 inline-flex items-center justify-center">
                      <Award className="w-10 h-10 text-emerald-400 animate-bounce" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-100 font-mono tracking-tight">
                      FINTECH CERTIFICATE OF EXCELLENCE
                    </h3>
                    <p className="text-xs text-slate-400 max-w-lg">
                      {t.academy.congrats}
                    </p>
                  </div>

                  {/* Certificate frame input */}
                  <div className="max-w-md mx-auto space-y-4 pt-2">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest text-left font-bold">
                        Enter Student Full Name for Certificate
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Sheikh Farid"
                        value={certifiedName}
                        onChange={(e) => setCertifiedName(e.target.value)}
                        className="w-full text-center bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-100 focus:outline-none transition-all font-sans"
                      />
                    </div>

                    {/* Interactive Badge representation */}
                    {certifiedName.trim() && (
                      <div className="border border-emerald-500/20 bg-slate-950 p-6 rounded-xl space-y-4 max-w-sm mx-auto shadow-2xl relative">
                        <div className="absolute top-2 right-2 flex items-center space-x-1 text-[9px] font-mono text-emerald-500 font-bold">
                          <ShieldCheck className="w-3 h-3 text-emerald-500" />
                          <span>VERIFIED</span>
                        </div>

                        <div className="text-center space-y-2">
                          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">RubelBank Academy</p>
                          <h4 className="text-base font-bold text-slate-100 tracking-tight font-mono uppercase">{certifiedName}</h4>
                          <div className="w-16 h-px bg-emerald-500/30 mx-auto"></div>
                          <p className="text-[10px] text-slate-400 max-w-xs font-sans">
                            Has successfully mastered <strong>{currentModule?.title?.[currentLanguage] || currentModule?.title?.['en']}</strong>.
                          </p>
                          <p className="text-[9px] font-mono text-slate-500 mt-2">ID: {certificateId}</p>
                        </div>
                      </div>
                    )}

                    {certificateClaimed ? (
                      <div className="bg-emerald-500/10 border border-emerald-500/20 py-3 rounded-xl text-emerald-400 font-mono text-xs font-bold text-center">
                        🎉 Certificate successfully generated and registered!
                      </div>
                    ) : (
                      <button
                        onClick={() => setCertificateClaimed(true)}
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold py-3 rounded-xl transition-all shadow-lg hover:shadow-emerald-500/20 flex items-center justify-center space-x-2 text-xs cursor-pointer"
                      >
                        <Star className="w-4 h-4 text-slate-950" />
                        <span>{t.academy.downloadBadge}</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      )}

    </div>
  );
}
