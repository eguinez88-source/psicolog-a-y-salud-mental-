import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, RefreshCw, Volume2, VolumeX, Wind, Sparkles } from "lucide-react";

export default function BreathingGuide() {
  const [phase, setPhase] = useState<"Inhala" | "Mantén" | "Exhala" | "Espera">("Inhala");
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [isRunning, setIsRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [completedCycles, setCompletedCycles] = useState(0);

  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Cycle management
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            // Transition to the next phase in box breathing
            if (phase === "Inhala") {
              setPhase("Mantén");
              playSynthTone(344); // Harmonic note for hold
              return 4;
            } else if (phase === "Mantén") {
              setPhase("Exhala");
              playSynthTone(256); // Deep calming frequency
              return 4;
            } else if (phase === "Exhala") {
              setPhase("Espera");
              playSynthTone(288); // Safe pause note
              return 4;
            } else {
              setPhase("Inhala");
              playSynthTone(384); // Upward note for inhalation
              setCompletedCycles((c) => c + 1);
              return 4;
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (interval) clearInterval(interval);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, phase]);

  // Audio synthesis using Web Audio API for zero-dependency high-fidelity relax sound
  const playSynthTone = (frequency: number) => {
    if (!soundEnabled || !isRunning) return;

    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }

      const ctx = audioContextRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      // Create oscillator and gain
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);

      // Smooth ramp up/down to prevent clicks
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.5);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.8);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 4.0);
    } catch (e) {
      console.error("Web Audio API error:", e);
    }
  };

  // Sound toggler
  const handleSoundToggle = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);

    if (nextState && isRunning) {
      // Initialize audio context
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      playSynthTone(384);
    }
  };

  const handleStartStop = () => {
    const nextRunning = !isRunning;
    setIsRunning(nextRunning);
    if (nextRunning) {
      setPhase("Inhala");
      setSecondsLeft(4);
      playSynthTone(384);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setPhase("Inhala");
    setSecondsLeft(4);
    setCompletedCycles(0);
  };

  // Get dynamic instructions and CSS classes based on Box Breathing phase
  const getPhaseData = () => {
    switch (phase) {
      case "Inhala":
        return {
          title: "Inhala profundamente",
          color: "bg-blue-500",
          scaleClass: "scale-115 duration-[4000ms]",
          subtext: "Llena tus pulmones con la brisa de Chañaral.",
          desc: "Expande el abdomen lentamente."
        };
      case "Mantén":
        return {
          title: "Sostén el aire",
          color: "bg-purple-500",
          scaleClass: "scale-115 duration-1000",
          subtext: "Siente la paz y la energía fluyendo en ti.",
          desc: "Relaja tus hombros."
        };
      case "Exhala":
        return {
          title: "Exhala suavemente",
          color: "bg-emerald-500",
          scaleClass: "scale-85 duration-[4000ms]",
          subtext: "Suelta las tensiones, temores y el estrés.",
          desc: "Deja ir todo el aire lentamente."
        };
      case "Espera":
        return {
          title: "Pausa en vacío",
          color: "bg-slate-500",
          scaleClass: "scale-85 duration-1000",
          subtext: "Disfruta de este momento de quietud total.",
          desc: "Quédate unos segundos sin aire."
        };
    }
  };

  const phaseData = getPhaseData();

  return (
    <div className="flex flex-col items-center justify-between min-h-[500px] p-6 rounded-3xl glass-panel border border-white/10 text-white relative overflow-hidden">
      
      {/* Decorative gradient aura */}
      <div className={`absolute -inset-10 opacity-20 blur-3xl transition-colors duration-[4000ms] ${
        phase === "Inhala" ? "bg-blue-500/30" : phase === "Mantén" ? "bg-purple-500/30" : phase === "Exhala" ? "bg-emerald-500/30" : "bg-slate-500/30"
      }`} />

      {/* Header */}
      <div className="text-center z-10 w-full">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-2">
          <Wind className="w-3.5 h-3.5" /> Respira Conmigo
        </div>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          Técnica de Respiración Cuadrada para calmar el sistema nervioso en situaciones de estrés o ansiedad.
        </p>
      </div>

      {/* Interactive visual breathing guide */}
      <div className="relative flex items-center justify-center my-8 z-10 w-full h-[220px]">
        {/* Animated scaling circle */}
        <div 
          className={`w-40 h-40 rounded-full flex flex-col items-center justify-center text-center transition-transform ease-in-out ${
            isRunning ? phaseData.scaleClass : "scale-100 duration-1000"
          } ${phaseData.color} shadow-2xl relative`}
        >
          {/* Inner ring pulse */}
          <div className="absolute inset-0 rounded-full border border-white/40 animate-ping opacity-25" />
          
          <span className="font-display font-extrabold text-3xl text-white tracking-tight drop-shadow-md">
            {isRunning ? secondsLeft : "Listo"}
          </span>
          <span className="text-[10px] uppercase font-bold text-white/80 tracking-wider mt-1 drop-shadow-sm">
            {isRunning ? `segundos` : "comenzar"}
          </span>
        </div>
      </div>

      {/* Controller HUD */}
      <div className="text-center z-10 w-full">
        <h3 className="font-display font-bold text-2xl text-slate-100 min-h-[32px]">
          {isRunning ? phaseData.title : "Box Breathing 4-4-4-4"}
        </h3>
        <p className="text-sm text-cyan-300 font-medium min-h-[20px] mt-1">
          {isRunning ? phaseData.subtext : "Haz clic en Comenzar para iniciar tu meditación guiada."}
        </p>
        <p className="text-xs text-slate-400 italic min-h-[16px] mt-1">
          {isRunning && phaseData.desc}
        </p>
      </div>

      {/* Buttons panel */}
      <div className="flex items-center gap-4 z-10 mt-6">
        <button
          onClick={handleStartStop}
          className={`px-6 py-3 rounded-full font-bold flex items-center gap-2 transition-all cursor-pointer ${
            isRunning 
              ? "bg-slate-800 text-white border border-white/10 hover:bg-slate-700" 
              : "bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:from-blue-600 hover:to-indigo-700 shadow-lg shadow-blue-500/20 hover:scale-105"
          }`}
        >
          {isRunning ? (
            <>
              <Pause className="w-4 h-4" /> Pausar
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" /> Comenzar
            </>
          )}
        </button>

        <button
          onClick={handleReset}
          className="p-3 bg-slate-800 hover:bg-slate-700 border border-white/10 text-slate-300 hover:text-white rounded-full transition-all cursor-pointer"
          title="Reiniciar ejercicio"
        >
          <RefreshCw className="w-4 h-4" />
        </button>

        <button
          onClick={handleSoundToggle}
          className={`p-3 border rounded-full transition-all cursor-pointer ${
            soundEnabled 
              ? "bg-purple-500/20 text-purple-300 border-purple-500/40 hover:bg-purple-500/30" 
              : "bg-slate-800 text-slate-400 border-white/10 hover:bg-slate-700"
          }`}
          title={soundEnabled ? "Desactivar sonidos de guía" : "Activar sonidos de guía sintetizados"}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>
      </div>

      {/* Footer statistics */}
      <div className="z-10 mt-4 text-[10px] text-slate-500 font-mono flex items-center gap-2">
        <span>Ciclos completados: <b className="text-emerald-400 text-xs">{completedCycles}</b></span>
        <span>•</span>
        <span>Relación: 4s c/u</span>
      </div>
    </div>
  );
}
