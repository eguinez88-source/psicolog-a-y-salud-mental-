import React, { useState, useEffect } from "react";
import { 
  QUIZ_QUESTIONS, 
  TRUE_FALSE_STATEMENTS, 
  EMOTIONS_MATCH, 
  MEMORY_BASE_EMOJIS, 
  DAILY_CHALLENGES 
} from "../data";
import { 
  Brain, 
  RotateCw, 
  CheckCircle, 
  XCircle, 
  HelpCircle, 
  Sparkles, 
  Calendar, 
  Smile, 
  Heart, 
  RefreshCw, 
  Award,
  BookOpen
} from "lucide-react";

export default function InteractiveGames() {
  const [activeTab, setActiveTab] = useState<"wheel" | "quiz" | "memory" | "truth" | "emotions" | "challenge">("wheel");

  // A. Ruleta de Bienestar states
  const [spinning, setSpinning] = useState(false);
  const [wheelResult, setWheelResult] = useState<string | null>(null);
  const [wheelDegree, setWheelDegree] = useState(0);

  // B. Quiz states
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizSelected, setQuizSelected] = useState<number | null>(null);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  // C. Memorice states
  interface Card {
    id: number;
    emoji: string;
    label: string;
    isFlipped: boolean;
    isMatched: boolean;
  }
  const [memoryCards, setMemoryCards] = useState<Card[]>([]);
  const [selectedCardIds, setSelectedCardIds] = useState<number[]>([]);
  const [memoryMoves, setMemoryMoves] = useState(0);
  const [memoryMatches, setMemoryMatches] = useState(0);

  // D. Verdadero o Falso states
  const [truthIndex, setTruthIndex] = useState(0);
  const [truthSelected, setTruthSelected] = useState<boolean | null>(null);
  const [truthAnswered, setTruthAnswered] = useState(false);
  const [truthScore, setTruthScore] = useState(0);

  // E. Relacionar Emociones states
  const [selectedEmotionIdx, setSelectedEmotionIdx] = useState<number | null>(null);

  // F. Desafío Diario states
  const [currentChallenge, setCurrentChallenge] = useState("");
  const [challengeCompleted, setChallengeCompleted] = useState(false);

  // Sound synthesis using Web Audio API for rewarding sounds
  const playBeep = (type: "correct" | "wrong" | "spin" | "win" | "click") => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === "correct") {
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.15); // E5
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.3);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      } else if (type === "wrong") {
        osc.frequency.setValueAtTime(220.00, ctx.currentTime); // A3
        osc.frequency.linearRampToValueAtTime(146.83, ctx.currentTime + 0.2); // D3
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      } else if (type === "spin") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(329.63, ctx.currentTime); // E4
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.1);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
      } else if (type === "win") {
        // Arpeggio
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
        osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2); // G5
        osc.frequency.setValueAtTime(1046.50, ctx.currentTime + 0.3); // C6
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
        osc.start();
        osc.stop(ctx.currentTime + 0.6);
      } else {
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.1);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
      }
    } catch (e) {
      // AudioContext fails silently if blocked by browser autoplay rules
    }
  };

  // Wheel values
  const wheelSectors = [
    "Da las gracias a alguien hoy",
    "Haz 5 respiraciones profundas",
    "Bebe un vaso de agua pura",
    "Estira tus brazos y piernas",
    "Recuerda un logro personal",
    "Sonríe durante 15 segundos",
    "Escribe un mensaje de apoyo",
    "Descansa tu vista del móvil"
  ];

  // Spin Wheel function
  const spinWheel = () => {
    if (spinning) return;
    setSpinning(true);
    setWheelResult(null);
    playBeep("click");

    const extraDeg = Math.floor(Math.random() * 360) + 1440; // At least 4 full spins
    const targetDeg = wheelDegree + extraDeg;
    setWheelDegree(targetDeg);

    // Audio click effect while spinning
    const spinInterval = setInterval(() => {
      playBeep("spin");
    }, 150);

    setTimeout(() => {
      clearInterval(spinInterval);
      setSpinning(false);
      
      // Calculate active sector
      const finalDeg = targetDeg % 360;
      const sectorWidth = 360 / wheelSectors.length;
      // Index is calculated counter-clockwise from top
      const index = Math.floor((360 - finalDeg) / sectorWidth) % wheelSectors.length;
      setWheelResult(wheelSectors[index]);
      playBeep("win");
    }, 2500);
  };

  // Initialize Memory game
  const initMemoryGame = () => {
    const cardsArray: Card[] = [];
    const baseList = [...MEMORY_BASE_EMOJIS, ...MEMORY_BASE_EMOJIS];
    // Shuffle
    const shuffledList = baseList.sort(() => Math.random() - 0.5);

    shuffledList.forEach((item, index) => {
      cardsArray.push({
        id: index,
        emoji: item.emoji,
        label: item.label,
        isFlipped: false,
        isMatched: false
      });
    });

    setMemoryCards(cardsArray);
    setSelectedCardIds([]);
    setMemoryMoves(0);
    setMemoryMatches(0);
  };

  useEffect(() => {
    initMemoryGame();
    // Daily challenge initial load
    setCurrentChallenge(DAILY_CHALLENGES[Math.floor(Math.random() * DAILY_CHALLENGES.length)]);
  }, []);

  // Handle Card click
  const handleCardClick = (id: number) => {
    if (selectedCardIds.length >= 2) return;
    const clickedCard = memoryCards.find(c => c.id === id);
    if (!clickedCard || clickedCard.isFlipped || clickedCard.isMatched) return;

    playBeep("click");

    // Flip card
    const updatedCards = memoryCards.map(c => c.id === id ? { ...c, isFlipped: true } : c);
    setMemoryCards(updatedCards);

    const nextSelected = [...selectedCardIds, id];
    setSelectedCardIds(nextSelected);

    if (nextSelected.length === 2) {
      setMemoryMoves(m => m + 1);
      const [firstId, secondId] = nextSelected;
      const card1 = updatedCards.find(c => c.id === firstId)!;
      const card2 = updatedCards.find(c => c.id === secondId)!;

      if (card1.emoji === card2.emoji) {
        // Matched
        setTimeout(() => {
          setMemoryCards(prev => prev.map(c => 
            c.id === firstId || c.id === secondId ? { ...c, isMatched: true } : c
          ));
          setSelectedCardIds([]);
          setMemoryMatches(m => {
            const next = m + 1;
            if (next === MEMORY_BASE_EMOJIS.length) {
              playBeep("win");
            } else {
              playBeep("correct");
            }
            return next;
          });
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          setMemoryCards(prev => prev.map(c => 
            c.id === firstId || c.id === secondId ? { ...c, isFlipped: false } : c
          ));
          setSelectedCardIds([]);
          playBeep("wrong");
        }, 1000);
      }
    }
  };

  // Quiz submission
  const handleQuizOption = (index: number) => {
    if (quizAnswered) return;
    setQuizSelected(index);
    setQuizAnswered(true);

    const isCorrect = index === QUIZ_QUESTIONS[quizIndex].correctIndex;
    if (isCorrect) {
      setQuizScore(s => s + 1);
      playBeep("correct");
    } else {
      playBeep("wrong");
    }
  };

  const nextQuiz = () => {
    setQuizSelected(null);
    setQuizAnswered(false);
    setQuizIndex((prev) => (prev + 1) % QUIZ_QUESTIONS.length);
  };

  const restartQuiz = () => {
    setQuizIndex(0);
    setQuizSelected(null);
    setQuizAnswered(false);
    setQuizScore(0);
  };

  // Truth or False submission
  const handleTruthChoice = (choice: boolean) => {
    if (truthAnswered) return;
    setTruthSelected(choice);
    setTruthAnswered(true);

    const isCorrect = choice === TRUE_FALSE_STATEMENTS[truthIndex].isTrue;
    if (isCorrect) {
      setTruthScore(s => s + 1);
      playBeep("correct");
    } else {
      playBeep("wrong");
    }
  };

  const nextTruth = () => {
    setTruthSelected(null);
    setTruthAnswered(false);
    setTruthIndex((prev) => (prev + 1) % TRUE_FALSE_STATEMENTS.length);
  };

  const restartTruth = () => {
    setTruthIndex(0);
    setTruthSelected(null);
    setTruthAnswered(false);
    setTruthScore(0);
  };

  const completeChallenge = () => {
    if (challengeCompleted) return;
    setChallengeCompleted(true);
    playBeep("win");
  };

  const nextChallenge = () => {
    setCurrentChallenge(DAILY_CHALLENGES[Math.floor(Math.random() * DAILY_CHALLENGES.length)]);
    setChallengeCompleted(false);
    playBeep("click");
  };

  return (
    <div className="rounded-3xl glass-panel border border-white/10 overflow-hidden shadow-2xl p-6 text-white min-h-[600px]">
      
      {/* Title */}
      <div className="text-center mb-6">
        <h2 className="font-display font-extrabold text-3xl text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 leading-tight">
          🎮 Laboratorio del Bienestar
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
          Aprende psicoeducación de forma interactiva. Elige tu juego favorito y supera tus marcas.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-4 border-b border-white/5 scrollbar-thin">
        {[
          { id: "wheel", label: "🎰 Ruleta" },
          { id: "quiz", label: "🧠 Quiz" },
          { id: "memory", label: "🃏 Memorice" },
          { id: "truth", label: "✅ Mitos" },
          { id: "emotions", label: "🎭 Emociones" },
          { id: "challenge", label: "📅 Reto Diario" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id as any);
              playBeep("click");
            }}
            className={`px-4 py-2 text-xs font-semibold rounded-full transition-all shrink-0 cursor-pointer ${
              activeTab === tab.id 
                ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/20" 
                : "bg-slate-900/60 text-slate-400 hover:text-white border border-white/5"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content wrapper */}
      <div className="mt-6 flex flex-col justify-center min-h-[400px]">

        {/* 1. RULETA */}
        {activeTab === "wheel" && (
          <div className="flex flex-col items-center">
            <p className="text-sm text-slate-300 text-center max-w-sm mb-6">
              ¿No sabes qué hacer hoy para sentirte bien? ¡Gira la Ruleta y recibe un desafío instantáneo!
            </p>

            {/* Simulated spinning wheel visually with elegant modern layout */}
            <div className="relative w-48 h-48 flex items-center justify-center">
              <div 
                className="w-44 h-44 rounded-full border-4 border-white/10 bg-slate-900 flex items-center justify-center shadow-2xl relative transition-transform duration-[2500ms] ease-out overflow-hidden"
                style={{ transform: `rotate(${wheelDegree}deg)` }}
              >
                {/* Sector dividers visually */}
                <div className="absolute inset-0 bg-[conic-gradient(from_0deg,rgba(16,185,129,0.15)_0deg_45deg,rgba(59,130,246,0.15)_45deg_90deg,rgba(168,85,247,0.15)_90deg_135deg,rgba(244,63,94,0.15)_135deg_180deg,rgba(16,185,129,0.15)_180deg_225deg,rgba(59,130,246,0.15)_225deg_270deg,rgba(168,85,247,0.15)_270deg_315deg,rgba(244,63,94,0.15)_315deg_360deg)]" />
                <div className="absolute w-[1px] h-full bg-white/10" />
                <div className="absolute h-[1px] w-full bg-white/10" />
                <div className="absolute w-[1px] h-full bg-white/10 rotate-45" />
                <div className="absolute h-[1px] w-full bg-white/10 rotate-45" />

                {/* Core hub */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-slate-950 to-slate-800 border-2 border-white/30 flex items-center justify-center z-10">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                </div>
              </div>

              {/* Indicator needle */}
              <div className="absolute -top-1 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[18px] border-t-emerald-400 z-20 drop-shadow" />
            </div>

            <button
              onClick={spinWheel}
              disabled={spinning}
              className="mt-8 px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold rounded-full transition-all disabled:opacity-40 flex items-center gap-2 hover:scale-105 cursor-pointer shadow-lg shadow-emerald-500/10"
            >
              <RotateCw className={`w-4 h-4 ${spinning ? "animate-spin" : ""}`} />
              {spinning ? "Girando..." : "Girar Ruleta"}
            </button>

            {wheelResult && (
              <div className="mt-8 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center max-w-sm animate-fade-in">
                <span className="text-[10px] font-bold uppercase text-emerald-400 tracking-widest block mb-1">Tu Reto De Bienestar:</span>
                <p className="font-display font-bold text-lg text-white">✨ {wheelResult} ✨</p>
                <p className="text-xs text-slate-400 mt-2">Cumple este gesto sencillo hoy para nutrir tu paz mental.</p>
              </div>
            )}
          </div>
        )}

        {/* 2. QUIZ */}
        {activeTab === "quiz" && (
          <div className="max-w-md mx-auto">
            <div className="flex justify-between items-center text-xs text-slate-400 mb-4 font-mono">
              <span>Pregunta {quizIndex + 1} de {QUIZ_QUESTIONS.length}</span>
              <span>Aciertos: <b className="text-emerald-400">{quizScore}</b></span>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/80 border border-white/5 mb-4">
              <h4 className="font-display font-bold text-lg text-white leading-snug">
                {QUIZ_QUESTIONS[quizIndex].question}
              </h4>
            </div>

            <div className="space-y-3">
              {QUIZ_QUESTIONS[quizIndex].options.map((opt, idx) => {
                let btnStyle = "bg-slate-900 hover:bg-slate-800 border-white/10 hover:border-indigo-500/50 text-slate-200";
                
                if (quizAnswered) {
                  if (idx === QUIZ_QUESTIONS[quizIndex].correctIndex) {
                    btnStyle = "bg-emerald-500/20 border-emerald-500/50 text-emerald-300";
                  } else if (quizSelected === idx) {
                    btnStyle = "bg-rose-500/20 border-rose-500/50 text-rose-300";
                  } else {
                    btnStyle = "bg-slate-900/40 border-white/5 text-slate-500";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={quizAnswered}
                    onClick={() => handleQuizOption(idx)}
                    className={`w-full p-4 rounded-xl border text-left text-sm font-semibold transition-all cursor-pointer flex justify-between items-center ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {quizAnswered && idx === QUIZ_QUESTIONS[quizIndex].correctIndex && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                    {quizAnswered && quizSelected === idx && idx !== QUIZ_QUESTIONS[quizIndex].correctIndex && <XCircle className="w-4 h-4 text-rose-400" />}
                  </button>
                );
              })}
            </div>

            {quizAnswered && (
              <div className="mt-4 p-4 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-xs text-slate-300 leading-relaxed animate-fade-in">
                <span className="font-bold text-indigo-300 block mb-1 uppercase tracking-wider">¿Por qué?</span>
                {QUIZ_QUESTIONS[quizIndex].explanation}
                
                <button
                  onClick={nextQuiz}
                  className="mt-4 w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-colors cursor-pointer text-center"
                >
                  Siguiente Pregunta
                </button>
              </div>
            )}

            {quizScore === QUIZ_QUESTIONS.length && quizAnswered && (
              <div className="mt-4 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/30 text-center animate-pulse">
                <p className="text-yellow-400 font-bold text-sm">🏆 ¡Excelente! Tienes un conocimiento sobresaliente.</p>
              </div>
            )}
          </div>
        )}

        {/* 3. MEMORICE */}
        {activeTab === "memory" && (
          <div className="flex flex-col items-center">
            <div className="flex justify-between items-center w-full max-w-xs text-xs text-slate-400 mb-4 font-mono">
              <span>Movimientos: <b className="text-white">{memoryMoves}</b></span>
              <span>Aciertos: <b className="text-emerald-400">{memoryMatches} de {MEMORY_BASE_EMOJIS.length}</b></span>
            </div>

            <div className="grid grid-cols-4 gap-3 max-w-xs w-full">
              {memoryCards.map((card) => {
                const showFace = card.isFlipped || card.isMatched;
                return (
                  <button
                    key={card.id}
                    onClick={() => handleCardClick(card.id)}
                    className={`h-16 rounded-xl flex items-center justify-center text-2xl font-bold transition-all border cursor-pointer ${
                      card.isMatched 
                        ? "bg-emerald-500/20 border-emerald-500/40 text-white opacity-60" 
                        : showFace 
                          ? "bg-slate-900 border-indigo-500/60 text-white" 
                          : "bg-slate-950 hover:bg-slate-900 border-white/10 hover:border-white/30 text-slate-600"
                    }`}
                  >
                    {showFace ? card.emoji : "❓"}
                  </button>
                );
              })}
            </div>

            {memoryMatches === MEMORY_BASE_EMOJIS.length && (
              <div className="mt-6 text-center animate-bounce">
                <p className="text-emerald-400 font-bold text-sm flex items-center gap-2 justify-center">
                  <Award className="w-5 h-5 text-yellow-400" /> ¡Felicitaciones! Has emparejado todo en {memoryMoves} movimientos.
                </p>
                <button
                  onClick={initMemoryGame}
                  className="mt-3 px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold text-xs rounded-full border border-emerald-500/30 transition-all cursor-pointer"
                >
                  Jugar de Nuevo
                </button>
              </div>
            )}
          </div>
        )}

        {/* 4. MITOS / VERDADERO O FALSO */}
        {activeTab === "truth" && (
          <div className="max-w-md mx-auto">
            <div className="flex justify-between items-center text-xs text-slate-400 mb-4 font-mono">
              <span>Mito {truthIndex + 1} de {TRUE_FALSE_STATEMENTS.length}</span>
              <span>Aciertos: <b className="text-emerald-400">{truthScore}</b></span>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/80 border border-white/5 mb-6 text-center">
              <HelpCircle className="w-10 h-10 text-indigo-400 mx-auto mb-3 animate-pulse" />
              <p className="font-display font-semibold text-lg text-slate-100">
                "{TRUE_FALSE_STATEMENTS[truthIndex].statement}"
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                disabled={truthAnswered}
                onClick={() => handleTruthChoice(true)}
                className={`p-4 rounded-xl border font-bold text-sm transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                  truthAnswered 
                    ? TRUE_FALSE_STATEMENTS[truthIndex].isTrue 
                      ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
                      : "bg-slate-900/40 border-white/5 text-slate-500"
                    : "bg-emerald-500/10 hover:bg-emerald-500/20 border-emerald-500/30 text-emerald-400 hover:text-white"
                }`}
              >
                <CheckCircle className="w-5 h-5" /> Verdadero
              </button>

              <button
                disabled={truthAnswered}
                onClick={() => handleTruthChoice(false)}
                className={`p-4 rounded-xl border font-bold text-sm transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                  truthAnswered 
                    ? !TRUE_FALSE_STATEMENTS[truthIndex].isTrue 
                      ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
                      : "bg-slate-900/40 border-white/5 text-slate-500"
                    : "bg-rose-500/10 hover:bg-rose-500/20 border-rose-500/30 text-rose-400 hover:text-white"
                }`}
              >
                <XCircle className="w-5 h-5" /> Falso
              </button>
            </div>

            {truthAnswered && (
              <div className="mt-4 p-4 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-xs text-slate-300 leading-relaxed animate-fade-in">
                <span className="font-bold text-indigo-300 block mb-1 uppercase tracking-wider">
                  {truthSelected === TRUE_FALSE_STATEMENTS[truthIndex].isTrue ? "🎉 ¡ACERTADO!" : "❌ MITO DETECTADO"}
                </span>
                {TRUE_FALSE_STATEMENTS[truthIndex].explanation}

                <button
                  onClick={nextTruth}
                  className="mt-4 w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-colors cursor-pointer text-center"
                >
                  Siguiente Mito
                </button>
              </div>
            )}
          </div>
        )}

        {/* 5. RELACIONAR EMOCIONES */}
        {activeTab === "emotions" && (
          <div className="max-w-md mx-auto">
            <p className="text-xs text-slate-400 text-center mb-4">
              Cada emoción cumple una función evolutiva saludable. Haz clic en cada una para descubrir su sabiduría oculta.
            </p>

            <div className="space-y-2.5">
              {EMOTIONS_MATCH.map((item, idx) => (
                <div key={idx} className="rounded-xl border border-white/5 overflow-hidden">
                  <button
                    onClick={() => {
                      setSelectedEmotionIdx(selectedEmotionIdx === idx ? null : idx);
                      playBeep("click");
                    }}
                    className={`w-full p-4 flex items-center justify-between text-sm font-bold text-left transition-all cursor-pointer ${
                      selectedEmotionIdx === idx 
                        ? "bg-indigo-900/30 border-b border-white/10" 
                        : "bg-slate-900/60 hover:bg-slate-900 text-slate-200"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-indigo-400" />
                      {item.emotion}
                    </span>
                    <span className="text-xs text-indigo-300 font-medium">
                      {selectedEmotionIdx === idx ? "Ocultar" : "Descubrir propósito"}
                    </span>
                  </button>

                  {selectedEmotionIdx === idx && (
                    <div className="p-4 bg-slate-950/80 text-xs text-slate-300 leading-relaxed flex gap-2 animate-slide-down">
                      <BookOpen className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                      <p>{item.description}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. RETO DIARIO */}
        {activeTab === "challenge" && (
          <div className="flex flex-col items-center text-center max-w-sm mx-auto">
            <div className="w-12 h-12 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center mb-4">
              <Calendar className="w-6 h-6 text-indigo-400" />
            </div>

            <span className="text-[10px] font-bold uppercase text-indigo-300 tracking-wider">Desafío Comunitario Chañaral:</span>
            <h3 className="font-display font-bold text-xl text-white mt-1 leading-snug">
              "{currentChallenge}"
            </h3>

            {!challengeCompleted ? (
              <button
                onClick={completeChallenge}
                className="mt-6 px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-sm font-bold rounded-full transition-all flex items-center gap-1.5 hover:scale-105 cursor-pointer shadow-lg shadow-emerald-500/10"
              >
                <CheckCircle className="w-4 h-4" /> Marcar como Cumplido
              </button>
            ) : (
              <div className="mt-6 p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-xs flex items-center gap-2 justify-center animate-bounce">
                <Award className="w-5 h-5 text-yellow-400" /> ¡Completado! Te has regalado un momento de bienestar hoy.
              </div>
            )}

            <button
              onClick={nextChallenge}
              className="mt-8 text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1 cursor-pointer transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Generar otro reto aleatorio
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
