/*
 * Título: Qui sap què
 * Autoría: David Cordones
 * Año: 2025
 * Licencia: AGPL v3
 */

import React, { useState, useEffect } from 'react';
import { Settings, BrainCircuit, Trophy, RotateCcw, Sparkles, X, ChevronRight, GraduationCap } from 'lucide-react';
import { AppTheme, AppLanguage, Category, Team, Question } from './types';
import { I18N_CONTENT } from './constants';
import { generateJeopardyGame, generateHint, generateExplanation } from './services/geminiService';
import { Footer } from './components/Footer';
import { SettingsModal } from './components/SettingsModal';
import { GeminiTutor } from './components/GeminiTutor';
import { sfx } from './utils/audio';
import ReactMarkdown from 'react-markdown';

const App: React.FC = () => {
  const [theme, setTheme] = useState<AppTheme>(AppTheme.SYSTEM);
  const [language, setLanguage] = useState<AppLanguage>(AppLanguage.CA);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [showTutor, setShowTutor] = useState(false);
  const [gameState, setGameState] = useState<'setup' | 'loading' | 'board' | 'finished'>('setup');
  
  // Game Params
  const [numTeams, setNumTeams] = useState(2);
  const [topicMode, setTopicMode] = useState<'single' | 'multi'>('single');
  const [mainTopic, setMainTopic] = useState('');
  const [catTopics, setCatTopics] = useState(['', '', '', '', '']);
  const [eduLevel, setEduLevel] = useState('');
  const [aiLang, setAiLang] = useState('Català');

  // Active Game State
  const [teams, setTeams] = useState<Team[]>([]);
  const [currentTeamIndex, setCurrentTeamIndex] = useState(0);
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeQuestion, setActiveQuestion] = useState<{catIdx: number, q: Question} | null>(null);
  const [feedback, setFeedback] = useState<{type: 'correct' | 'incorrect', emoji: string} | null>(null);
  
  // Question Modal State
  const [modalStage, setModalStage] = useState<'question' | 'answer'>('question');
  const [hint, setHint] = useState('');
  const [explanation, setExplanation] = useState('');
  const [isRebound, setIsRebound] = useState(false);
  const [usedHint, setUsedHint] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    const isDark = theme === AppTheme.DARK || (theme === AppTheme.SYSTEM && window.matchMedia('(prefers-color-scheme: dark)').matches);
    root.classList.toggle('dark', isDark);
  }, [theme]);

  const t = I18N_CONTENT[language];

  const startGame = async () => {
    setGameState('loading');
    try {
      const topic = topicMode === 'single' ? mainTopic : catTopics;
      const data = await generateJeopardyGame(topic, eduLevel, aiLang);
      
      const initialTeams = Array.from({length: numTeams}, (_, i) => ({
        name: `${language === AppLanguage.EN ? 'Team' : (language === AppLanguage.CA ? 'Equip' : 'Equipo')} ${i + 1}`,
        score: 0
      }));

      setTeams(initialTeams);
      setCategories(data);
      setGameState('board');
      setShowTutor(false);
    } catch (error) {
      alert(t.error);
      setGameState('setup');
    }
  };

  const handleScore = (isCorrect: boolean) => {
    const responderIdx = isRebound ? (currentTeamIndex + 1) % teams.length : currentTeamIndex;
    const q = activeQuestion!.q;
    let finalPoints = q.points;
    
    if (isRebound) finalPoints *= 0.75;
    if (usedHint) finalPoints *= 0.75;
    finalPoints = Math.floor(finalPoints);

    const newTeams = [...teams];
    if (isCorrect) {
      newTeams[responderIdx].score += finalPoints;
      sfx.playCorrect();
    } else {
      newTeams[responderIdx].score -= Math.floor(q.points * 0.5);
      sfx.playIncorrect();
    }
    setTeams(newTeams);

    // Animation
    setFeedback({
      type: isCorrect ? 'correct' : 'incorrect',
      emoji: isCorrect ? '🎉' : '😢'
    });

    // Update Category
    const newCats = [...categories];
    newCats[activeQuestion!.catIdx].questions = newCats[activeQuestion!.catIdx].questions.map(item => 
      item.id === q.id ? { ...item, answered: true } : item
    );
    setCategories(newCats);

    setTimeout(() => {
      setFeedback(null);
      setActiveQuestion(null);
      setCurrentTeamIndex((currentTeamIndex + 1) % teams.length);
      checkGameEnd(newCats);
    }, 1500);
  };

  const checkGameEnd = (currentCats: Category[]) => {
    const allAnswered = currentCats.every(cat => cat.questions.every(q => q.answered));
    if (allAnswered) setGameState('finished');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors">
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setGameState('setup')}>
            <BrainCircuit className="w-8 h-8 text-primary-600" />
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-blue-500">{t.title}</h1>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => { setShowTutor(!showTutor); sfx.playSelect(); }}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold transition-colors ${showTutor ? 'bg-primary-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
            >
              <GraduationCap className="w-4 h-4" />
              {t.askTutor}
            </button>
            <button onClick={() => { setIsSettingsOpen(true); sfx.playSelect(); }} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
              <Settings className="w-6 h-6 text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-8">
        {showTutor ? (
          <GeminiTutor t={t} currentLanguage={language} />
        ) : (
          <>
            {gameState === 'setup' && (
              <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 space-y-6">
                <div className="text-center">
                  <h2 className="text-3xl font-black text-gray-900 dark:text-white">{t.welcome}</h2>
                  <p className="text-gray-500 mt-2">{t.eduLevel}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">{t.numTeams}</label>
                    <input type="number" min="2" max="5" value={numTeams} onChange={e => setNumTeams(Number(e.target.value))} className="w-full p-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary-500 transition-all outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">{t.eduLevel}</label>
                    <input type="text" value={eduLevel} onChange={e => setEduLevel(e.target.value)} placeholder="ex: 3r ESO" className="w-full p-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary-500 transition-all outline-none" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">{t.topicMode}</label>
                  <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-900 rounded-2xl">
                    <button onClick={() => setTopicMode('single')} className={`flex-1 py-2 px-4 rounded-xl transition-all font-bold text-sm ${topicMode === 'single' ? 'bg-white dark:bg-gray-800 shadow-md text-primary-600' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}>{t.singleTopic}</button>
                    <button onClick={() => setTopicMode('multi')} className={`flex-1 py-2 px-4 rounded-xl transition-all font-bold text-sm ${topicMode === 'multi' ? 'bg-white dark:bg-gray-800 shadow-md text-primary-600' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}>{t.multiTopic}</button>
                  </div>
                </div>

                {topicMode === 'single' ? (
                  <div className="space-y-2">
                     <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">{t.mainTopic}</label>
                     <input type="text" value={mainTopic} onChange={e => setMainTopic(e.target.value)} placeholder={t.mainTopic} className="w-full p-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary-500 outline-none" />
                  </div>
                ) : (
                  <div className="grid gap-2">
                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">{t.multiTopic}</label>
                    {catTopics.map((v, i) => (
                      <input key={i} value={v} onChange={e => {
                        const next = [...catTopics];
                        next[i] = e.target.value;
                        setCatTopics(next);
                      }} placeholder={`${t.categoryPlaceholder} ${i+1}`} className="w-full p-2.5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary-500 outline-none" />
                    ))}
                  </div>
                )}

                <div className="space-y-2">
                   <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">{t.aiLanguage}</label>
                   <input type="text" value={aiLang} onChange={e => setAiLang(e.target.value)} placeholder={t.aiLanguage} className="w-full p-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary-500 outline-none" />
                </div>

                <button onClick={() => { startGame(); sfx.playSelect(); }} className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-2xl shadow-lg shadow-primary-500/30 transition-all active:scale-95 flex items-center justify-center gap-2">
                  <BrainCircuit className="w-5 h-5" />
                  {t.startBtn}
                </button>
              </div>
            )}

            {gameState === 'loading' && (
              <div className="flex flex-col items-center justify-center py-24 space-y-6">
                <div className="relative">
                  <BrainCircuit className="w-20 h-20 text-primary-600 animate-pulse" />
                  <Sparkles className="w-8 h-8 text-yellow-400 absolute -top-2 -right-2 animate-bounce" />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-2xl font-black text-gray-900 dark:text-white animate-pulse">{t.loading}</p>
                  <p className="text-gray-500 max-w-xs mx-auto">Gemini està preparant les millors preguntes per al vostre nivell...</p>
                </div>
              </div>
            )}

            {gameState === 'board' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="flex flex-wrap justify-center gap-4">
                  {teams.map((team, i) => (
                    <div key={i} className={`p-4 min-w-[120px] rounded-2xl shadow-sm border transition-all ${i === currentTeamIndex ? 'ring-4 ring-primary-500 bg-primary-50 dark:bg-primary-900/20 border-primary-200' : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700'}`}>
                       <p className="text-xs font-bold uppercase text-gray-500 tracking-wider mb-1">{team.name}</p>
                       <p className="text-3xl font-black text-primary-600">{team.score}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 overflow-x-auto pb-4">
                  {categories.map((cat, cIdx) => (
                    <div key={cIdx} className="space-y-4 min-w-[150px]">
                      <div className="h-20 flex items-center justify-center bg-primary-600 text-white p-3 rounded-2xl font-black text-center text-sm shadow-lg leading-tight border-b-4 border-primary-800">
                        {cat.categoryName}
                      </div>
                      {cat.questions.map((q, qIdx) => (
                        <button
                          key={qIdx}
                          disabled={q.answered}
                          onClick={() => {
                            sfx.playSelect();
                            setActiveQuestion({catIdx: cIdx, q});
                            setModalStage('question');
                            setHint('');
                            setExplanation('');
                            setIsRebound(false);
                            setUsedHint(false);
                          }}
                          className={`w-full py-8 rounded-2xl font-black text-2xl shadow-md transition-all ${q.answered ? 'bg-gray-200 dark:bg-gray-800 text-gray-400 opacity-50 cursor-not-allowed' : 'bg-indigo-500 hover:bg-indigo-600 text-white hover:-translate-y-1 active:scale-95 border-b-4 border-indigo-700'}`}
                        >
                          {q.points}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {gameState === 'finished' && (
              <div className="max-w-xl mx-auto text-center space-y-8 py-10 animate-in zoom-in duration-500">
                <div className="relative inline-block">
                  <Trophy className="w-32 h-32 text-yellow-500 mx-auto animate-bounce" />
                  <Sparkles className="w-12 h-12 text-blue-500 absolute top-0 left-0 animate-pulse" />
                </div>
                <h2 className="text-5xl font-black text-gray-900 dark:text-white">{t.gameFinished}</h2>
                <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700 space-y-6">
                  <h3 className="text-xl font-bold text-gray-400 uppercase tracking-widest">{t.finalScores}</h3>
                  <div className="space-y-3">
                    {teams.sort((a,b) => b.score - a.score).map((team, i) => (
                      <div key={i} className={`flex justify-between items-center p-4 rounded-xl ${i === 0 ? 'bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200' : 'bg-gray-50 dark:bg-gray-900/50'}`}>
                        <div className="flex items-center gap-3">
                          <span className={`w-8 h-8 flex items-center justify-center rounded-full font-bold ${i === 0 ? 'bg-yellow-500 text-white' : 'bg-gray-300 text-gray-600'}`}>{i+1}</span>
                          <span className="font-bold text-lg">{team.name}</span>
                        </div>
                        <span className="text-3xl font-black text-primary-600">{team.score}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <button onClick={() => { setGameState('setup'); sfx.playSelect(); }} className="flex items-center gap-3 mx-auto px-10 py-5 bg-primary-600 text-white rounded-2xl font-black text-lg hover:scale-105 transition shadow-xl shadow-primary-500/30">
                  <RotateCcw className="w-6 h-6" /> {t.restart}
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Question Modal */}
      {activeQuestion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-white dark:bg-gray-800 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in duration-300">
            <div className="p-4 border-b dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-900/50">
              <div className="flex gap-4 items-center">
                <span className="bg-primary-600 text-white px-4 py-1.5 rounded-full text-sm font-black uppercase tracking-wider">{activeQuestion.q.points} {t.points}</span>
                <span className="text-sm font-bold text-gray-500">{categories[activeQuestion.catIdx].categoryName}</span>
              </div>
              <button onClick={() => { setActiveQuestion(null); sfx.playSelect(); }} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-10 flex-grow overflow-y-auto space-y-8 text-center">
              <h3 className="text-4xl font-black leading-tight text-gray-900 dark:text-white">{activeQuestion.q.text}</h3>
              
              {(isRebound || usedHint) && (
                <div className="flex flex-wrap justify-center gap-3">
                  {isRebound && <span className="bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 px-4 py-1.5 rounded-full text-xs font-black uppercase border border-orange-200">{t.reboundNotice}</span>}
                  {usedHint && <span className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 px-4 py-1.5 rounded-full text-xs font-black uppercase border border-purple-200">{t.hintPenalty}</span>}
                </div>
              )}

              {hint && (
                <div className="p-5 bg-purple-50 dark:bg-purple-900/20 border-2 border-dashed border-purple-200 dark:border-purple-800 rounded-3xl text-left animate-in fade-in slide-in-from-top-2">
                  <p className="text-xs font-black text-purple-600 dark:text-purple-400 uppercase mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> Pista:
                  </p>
                  <p className="text-purple-900 dark:text-purple-200 text-lg italic leading-relaxed">{hint}</p>
                </div>
              )}

              {modalStage === 'answer' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-500">
                  <div className="py-6 border-y-2 border-dashed border-green-200 dark:border-green-800">
                    <p className="text-xs font-black text-green-600 dark:text-green-400 uppercase mb-2">Resposta Correcta:</p>
                    <p className="text-4xl font-black text-green-700 dark:text-green-400">{activeQuestion.q.answer}</p>
                  </div>
                  {explanation && (
                    <div className="p-6 bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-100 dark:border-blue-800 rounded-3xl text-left prose prose-lg dark:prose-invert max-w-none">
                      <p className="text-xs font-black text-blue-600 dark:text-blue-400 uppercase mb-2 flex items-center gap-2">
                        <ChevronRight className="w-4 h-4" /> Sabies que...?
                      </p>
                      <ReactMarkdown>{explanation}</ReactMarkdown>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="p-6 bg-gray-50 dark:bg-gray-900/50 border-t dark:border-gray-700 grid grid-cols-2 md:grid-cols-4 gap-3">
              {modalStage === 'question' ? (
                <>
                  <button onClick={async () => {
                    sfx.playSelect();
                    setUsedHint(true);
                    const h = await generateHint(activeQuestion.q.text, activeQuestion.q.answer, aiLang);
                    setHint(h);
                  }} disabled={!!hint} className="col-span-1 p-4 bg-purple-600 hover:bg-purple-700 text-white font-black rounded-2xl text-sm disabled:opacity-50 transition-all flex flex-col items-center justify-center gap-1">
                    <Sparkles className="w-5 h-5" />
                    {t.hintBtn}
                  </button>
                  <button onClick={() => { sfx.playPass(); setIsRebound(true); }} disabled={isRebound} className="col-span-1 p-4 bg-orange-500 hover:bg-orange-600 text-white font-black rounded-2xl text-sm disabled:opacity-50 transition-all flex flex-col items-center justify-center gap-1">
                    <RotateCcw className="w-5 h-5" />
                    {t.passBtn}
                  </button>
                  <button onClick={async () => {
                    sfx.playSelect();
                    setModalStage('answer');
                    const exp = await generateExplanation(activeQuestion.q.text, activeQuestion.q.answer, aiLang);
                    setExplanation(exp);
                  }} className="col-span-2 p-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl text-lg shadow-lg shadow-blue-500/20 transition-all">
                    {t.showAnswerBtn}
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => handleScore(true)} className="col-span-2 p-5 bg-green-600 hover:bg-green-700 text-white font-black rounded-2xl flex items-center justify-center gap-3 text-xl transition-all shadow-lg shadow-green-500/20 active:scale-95">
                    {t.correct} <ChevronRight className="w-6 h-6" />
                  </button>
                  <button onClick={() => handleScore(false)} className="col-span-2 p-5 bg-red-600 hover:bg-red-700 text-white font-black rounded-2xl flex items-center justify-center gap-3 text-xl transition-all shadow-lg shadow-red-500/20 active:scale-95">
                    {t.incorrect}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Animation Feedback Overlay */}
      {feedback && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none animate-in zoom-in fade-in duration-300">
           <span className="text-[15rem] filter drop-shadow-2xl select-none">{feedback.emoji}</span>
        </div>
      )}

      <Footer t={t} />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        currentTheme={theme}
        setTheme={setTheme}
        currentLanguage={language}
        setLanguage={setLanguage}
        t={t}
      />
    </div>
  );
};

export default App;
