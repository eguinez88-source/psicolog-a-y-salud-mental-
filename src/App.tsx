import React, { useState, useEffect } from "react";
import { 
  Heart, 
  Brain, 
  Users, 
  Moon, 
  Dumbbell, 
  Trees, 
  Utensils, 
  Coffee, 
  Wind, 
  Sparkles, 
  XCircle, 
  Home, 
  Smile, 
  Phone, 
  Share2, 
  MapPin, 
  Volume2, 
  Info, 
  ChevronRight, 
  RefreshCw, 
  MessageSquare,
  Facebook,
  Award,
  AlertOctagon,
  Eye,
  CheckCircle2,
  Lock,
  ArrowDownCircle,
  Stethoscope,
  Activity,
  HeartPulse
} from "lucide-react";

import { AccessibilityConfig } from "./types";
import { 
  WHAT_IS_MENTAL_HEALTH, 
  HOW_TO_CARE, 
  TRAFFIC_LIGHT_DATA, 
  PROTECTIVE_FACTORS, 
  RISK_FACTORS, 
  SUICIDE_PREVENTION_MESSAGES, 
  HOW_TO_HELP_STEPS, 
  EMERGENCY_CONTACTS, 
  MOTIVATIONAL_PHRASES 
} from "./data";

// Sub-components
import AccessibilityToolbar from "./components/AccessibilityToolbar";
import AuraChatbot from "./components/AuraChatbot";
import BreathingGuide from "./components/BreathingGuide";
import InteractiveGames from "./components/InteractiveGames";
import ChañaralMap from "./components/ChañaralMap";
import MinimalistAnimatedBg from "./components/MinimalistAnimatedBg";

export default function App() {
  // 1. Accessibility State
  const [accessConfig, setAccessConfig] = useState<AccessibilityConfig>({
    fontSize: "normal",
    darkMode: true,
    highContrast: false,
    speechEnabled: false
  });

  // 2. Phrase of the day
  const [phrase, setPhrase] = useState("");
  useEffect(() => {
    // Select a random motivational phrase
    const randomPhrase = MOTIVATIONAL_PHRASES[Math.floor(Math.random() * MOTIVATIONAL_PHRASES.length)];
    setPhrase(randomPhrase);
  }, []);

  const refreshPhrase = () => {
    const currentIndex = MOTIVATIONAL_PHRASES.indexOf(phrase);
    let nextIndex = Math.floor(Math.random() * MOTIVATIONAL_PHRASES.length);
    if (nextIndex === currentIndex) {
      nextIndex = (nextIndex + 1) % MOTIVATIONAL_PHRASES.length;
    }
    setPhrase(MOTIVATIONAL_PHRASES[nextIndex]);
    speakText(MOTIVATIONAL_PHRASES[nextIndex]);
  };

  // 3. Traffic Light Active Sector
  const [activeTrafficColor, setActiveTrafficColor] = useState<"red" | "yellow" | "green" | null>("green");

  // 4. Copied link indicator
  const [copied, setCopied] = useState(false);

  // Scroll to top on first load to make sure it opens at Section 1 (Inicio)
  useEffect(() => {
    // Force scroll to top on page load / mount
    window.scrollTo({ top: 0, behavior: "instant" as any });
    
    // If there's a hash on initial load, remove it so they stay at Section 1
    if (window.location.hash) {
      window.history.replaceState("", document.title, window.location.pathname + window.location.search);
    }
  }, []);

  // Helper to read text aloud (disabled as requested)
  const speakText = (text: string) => {
    // Disabled
  };

  // Copy Link function
  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    speakText("Enlace copiado al portapapeles. ¡Comparte salud mental!");
    setTimeout(() => setCopied(false), 2000);
  };

  // Get dynamic font size classes
  const getFontSizeClass = () => {
    if (accessConfig.fontSize === "large") return "text-[18px] leading-relaxed";
    if (accessConfig.fontSize === "extra-large") return "text-[21px] leading-loose";
    return "text-[15px] leading-relaxed";
  };

  const getHeadingSizeClass = (level: 1 | 2 | 3) => {
    if (level === 1) {
      if (accessConfig.fontSize === "large") return "text-5xl md:text-7xl font-extrabold";
      if (accessConfig.fontSize === "extra-large") return "text-6xl md:text-8xl font-black";
      return "text-4xl md:text-6xl font-extrabold";
    }
    if (level === 2) {
      if (accessConfig.fontSize === "large") return "text-4xl font-bold";
      if (accessConfig.fontSize === "extra-large") return "text-5xl font-extrabold";
      return "text-3xl font-bold";
    }
    return "text-xl font-bold";
  };

  // Icon mapping helpers for clean rendering
  const renderIcon = (name: string, className = "w-6 h-6") => {
    switch (name) {
      case "Heart": return <Heart className={className} />;
      case "Brain": return <Brain className={className} />;
      case "Users": return <Users className={className} />;
      case "Moon": return <Moon className={className} />;
      case "Dumbbell": return <Dumbbell className={className} />;
      case "Trees": return <Trees className={className} />;
      case "Utensils": return <Utensils className={className} />;
      case "Coffee": return <Coffee className={className} />;
      case "Wind": return <Wind className={className} />;
      case "Sparkles": return <Sparkles className={className} />;
      case "XCircle": return <XCircle className={className} />;
      case "Home": return <Home className={className} />;
      case "Smile": return <Smile className={className} />;
      default: return <Sparkles className={className} />;
    }
  };

  return (
    <div 
      className={`min-h-screen transition-colors duration-500 font-sans ${
        accessConfig.darkMode ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"
      } ${accessConfig.highContrast ? "high-contrast" : ""}`}
    >
      
      {/* Background visual canvas (Atacama / Celestial aesthetic) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Animated Aurora blur circles */}
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-cyan-500/10 blur-[120px] animate-pulse-slow" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 rounded-full bg-purple-500/10 blur-[120px]" />
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 rounded-full bg-emerald-500/10 blur-[120px] animate-pulse-slow" />
        
        {/* Desert dunes subtle horizon lines in high contrast */}
        <div className="absolute bottom-0 left-0 right-0 h-[20vh] bg-gradient-to-t from-slate-950/20 via-transparent to-transparent opacity-40 border-t border-white/5" />
      </div>

      {/* Accessibility floating toolbar */}
      <AccessibilityToolbar config={accessConfig} onChange={setAccessConfig} />

      {/* Top Banner - Phrase of the Day */}
      <div className="w-full bg-gradient-to-r from-cyan-900/35 via-purple-900/35 to-emerald-950/35 border-b border-white/10 py-3 px-4 z-20 relative text-center">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-cyan-400">
            <Sparkles className="w-4 h-4 text-cyan-300 animate-spin-slow" />
            <span>Reflexión Comunitaria:</span>
          </div>
          <p className="text-xs font-medium italic text-slate-200 select-all">
            "{phrase}"
          </p>
          <button 
            onClick={refreshPhrase}
            className="p-1.5 rounded-full bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-all cursor-pointer"
            title="Siguiente Frase"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Sticky navigation bar for Apple/Linear feel */}
      <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-slate-950/80 dark:bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-400 via-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 border border-white/10 shrink-0">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-xs sm:text-sm tracking-widest text-white leading-tight uppercase">
                Psicología <span className="text-cyan-400 font-extrabold">&</span> Salud Mental
              </span>
              <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold leading-none mt-1">
                Hospital Dr. Jerónimo Méndez
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {[
              { label: "Bienestar", href: "#que-es" },
              { label: "Autocuidado", href: "#cuidado" },
              { label: "Semáforo", href: "#semaforo" },
              { label: "Prevención", href: "#prevencion" },
              { label: "Juegos", href: "#juegos" },
              { label: "Respira", href: "#respira" },
              { label: "AURA IA", href: "#aura" },
              { label: "Mapa", href: "#mapa" }
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-all"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#ayuda-directa"
            className="px-4 py-2 rounded-full text-xs font-bold bg-gradient-to-r from-rose-500 to-pink-600 text-white hover:shadow-lg hover:shadow-rose-500/20 transition-all flex items-center gap-1.5"
          >
            <Volume2 className="w-3.5 h-3.5 animate-pulse" /> Ayuda Urgente
          </a>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">

        {/* HERO SECTION */}
        <section 
          id="hero" 
          className="min-h-[85vh] flex flex-col justify-center items-center text-center py-12 relative overflow-hidden rounded-3xl"
        >
          {/* Minimalist animated canvas background */}
          <MinimalistAnimatedBg />

          {/* Neon decorative background glow */}
          <div className="absolute w-80 h-80 rounded-full bg-indigo-600/10 blur-[140px] -z-10 animate-pulse-slow pointer-events-none" />

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-cyan-300 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur">
            <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>Portal Comunitario de Salud Mental</span>
          </div>

          <h1 className={`${getHeadingSizeClass(1)} tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400 leading-tight max-w-5xl mb-6 flex flex-col items-center justify-center`}>
            <span>NO HAY SALUD SIN</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400 font-black">SALUD MENTAL</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-300 font-light tracking-wide max-w-3xl mb-12 leading-relaxed">
            Cuidar tu mente también es cuidar tu vida. <span className="text-white block mt-2 font-normal">Un espacio interactivo, cercano y esperanzador diseñado para la comunidad de Chañaral.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <a
              id="hero-btn-begin"
              href="#que-es"
              className="w-full sm:w-auto px-8 py-4 rounded-full font-bold bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 text-slate-950 transition-all hover:scale-105 shadow-xl shadow-emerald-400/10 text-center cursor-pointer"
            >
              🟢 Comenzar
            </a>
            <a
              id="hero-btn-need-help"
              href="#ayuda-directa"
              className="w-full sm:w-auto px-8 py-4 rounded-full font-bold bg-gradient-to-r from-rose-500 to-pink-600 text-white transition-all hover:scale-105 shadow-xl shadow-rose-500/20 text-center cursor-pointer"
            >
              ❤️ Necesito ayuda
            </a>
          </div>

          {/* Scrolling down visual tip */}
          <div className="absolute bottom-4 flex flex-col items-center gap-1 opacity-60">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Desliza para explorar</span>
            <ArrowDownCircle className="w-5 h-5 text-slate-400 animate-bounce" />
          </div>
        </section>

        {/* 1. ¿QUÉ ES LA SALUD MENTAL? */}
        <section id="que-es" className="py-24 border-t border-white/10 relative">
          <div className="absolute top-12 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-emerald-500/5 blur-[100px] pointer-events-none" />
          
          <div className="text-center max-w-4xl mx-auto mb-16 relative">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-4">
              🟢 Punto de partida
            </span>
            <h2 className={`${getHeadingSizeClass(2)} text-white mt-1 mb-6 tracking-tight bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-300`}>
              ¿Qué es la salud mental?
            </h2>
            <div 
              className="relative p-8 md:p-10 rounded-3xl bg-slate-900/40 border border-white/15 shadow-2xl hover:bg-slate-900/60 transition-all select-none group"
            >
              <p className="text-lg md:text-2xl text-slate-100 font-light leading-relaxed italic">
                "La salud mental <strong className="text-emerald-400 font-medium">no es simplemente la ausencia de trastornos o afecciones</strong>; es un estado dinámico de equilibrio integral, resiliencia and bienestar en el cual la persona es plenamente consciente de sus propias capacidades, puede afrontar las tensiones normales de la vida, trabajar de forma productiva y contribuir activamente a su comunidad."
              </p>
              
              <p className="text-sm md:text-base text-slate-400 mt-6 font-light max-w-2xl mx-auto">
                Es la base de nuestro de pensamiento, nuestra comunicación, nuestra aprendizaje y el autocuidado que sustenta nuestra experiencia humana y conexión colectiva.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHAT_IS_MENTAL_HEALTH.map((item) => (
              <div
                key={item.id}
                className="group relative rounded-3xl p-8 glass-panel hover:bg-slate-900/80 transition-all duration-300 border border-white/10 hover:border-indigo-500/30 shadow-lg select-none"
              >
                {/* Colored visual bar */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl bg-gradient-to-r ${item.color}`} />
                
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                    {renderIcon(item.iconName, "w-6 h-6 text-indigo-300")}
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-white">
                    {item.title}
                  </h3>
                </div>

                <p className={`${getFontSizeClass()} text-slate-300`}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>


        {/* 2. ¿CÓMO CUIDARLA? */}
        <section id="cuidado" className="py-24 border-t border-white/10">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Hábitos fundamentales</span>
            <h2 className={`${getHeadingSizeClass(2)} text-white mt-1 mb-4`}>¿Cómo cuidarla?</h2>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              Pequeñas decisiones y rutinas diarias construyen un pilar irrompible para tu mente y estado de ánimo.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_TO_CARE.map((item, idx) => (
              <div
                key={idx}
                onClick={() => speakText(`${item.title}: ${item.description}`)}
                className="group rounded-3xl p-6 glass-panel hover:bg-slate-900/60 transition-all border border-white/10 hover:border-indigo-500/30 hover:scale-102 cursor-pointer select-none"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.color}`}>
                    {renderIcon(item.icon, "w-5 h-5")}
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-base text-white">{item.title}</h3>
                    <span className="text-[10px] text-indigo-400 uppercase font-bold tracking-wider">{item.subtitle}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>


        {/* 3. SEMÁFORO INTERACTIVO */}
        <section id="semaforo" className="py-24 border-t border-white/10">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Autodiagnóstico Preventivo</span>
            <h2 className={`${getHeadingSizeClass(2)} text-white mt-1 mb-4`}>Semáforo del Bienestar</h2>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              Haz clic en cada color para identificar en qué estado emocional te encuentras hoy y conocer recomendaciones instantáneas.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Semantic semaphore body (3 giant buttons) */}
            <div className="lg:col-span-5 flex flex-col items-center gap-4 bg-slate-900/50 p-6 rounded-3xl border border-white/5 shadow-inner max-w-sm mx-auto w-full">
              
              {/* Green light */}
              <button
                onClick={() => {
                  setActiveTrafficColor("green");
                  speakText("Semáforo Verde: Bienestar y prevención saludable.");
                }}
                className={`w-full p-6 rounded-2xl flex items-center gap-4 transition-all cursor-pointer ${
                  activeTrafficColor === "green" 
                    ? "bg-emerald-500/25 border-2 border-emerald-500 shadow-xl shadow-emerald-500/20 scale-102" 
                    : "bg-slate-950 border border-white/5 opacity-50 hover:opacity-80"
                }`}
              >
                <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/40">
                  <Smile className="w-6 h-6 text-slate-950 fill-current" />
                </div>
                <div className="text-left">
                  <h4 className="font-display font-black text-lg text-white">Verde</h4>
                  <span className="text-[10px] text-emerald-400 uppercase font-bold tracking-widest">Bienestar Activo</span>
                </div>
              </button>

              {/* Yellow light */}
              <button
                onClick={() => {
                  setActiveTrafficColor("yellow");
                  speakText("Semáforo Amarillo: Cuidado y reajuste preventivo.");
                }}
                className={`w-full p-6 rounded-2xl flex items-center gap-4 transition-all cursor-pointer ${
                  activeTrafficColor === "yellow" 
                    ? "bg-amber-400/25 border-2 border-amber-400 shadow-xl shadow-amber-400/20 scale-102" 
                    : "bg-slate-950 border border-white/5 opacity-50 hover:opacity-80"
                }`}
              >
                <div className="w-12 h-12 rounded-full bg-amber-400 flex items-center justify-center shadow-lg shadow-amber-400/40">
                  <Info className="w-6 h-6 text-slate-950" />
                </div>
                <div className="text-left">
                  <h4 className="font-display font-black text-lg text-white">Amarillo</h4>
                  <span className="text-[10px] text-amber-400 uppercase font-bold tracking-widest">Advertencia</span>
                </div>
              </button>

              {/* Red light */}
              <button
                onClick={() => {
                  setActiveTrafficColor("red");
                  speakText("Semáforo Rojo: Alerta extrema. Pide ayuda de urgencia.");
                }}
                className={`w-full p-6 rounded-2xl flex items-center gap-4 transition-all cursor-pointer ${
                  activeTrafficColor === "red" 
                    ? "bg-red-500/25 border-2 border-red-500 shadow-xl shadow-red-500/20 scale-102" 
                    : "bg-slate-950 border border-white/5 opacity-50 hover:opacity-80"
                }`}
              >
                <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center shadow-lg shadow-red-500/40">
                  <AlertOctagon className="w-6 h-6 text-slate-950" />
                </div>
                <div className="text-left">
                  <h4 className="font-display font-black text-lg text-white">Rojo</h4>
                  <span className="text-[10px] text-red-400 uppercase font-bold tracking-widest">Alerta Grave</span>
                </div>
              </button>

            </div>

            {/* Recommendations Display */}
            <div className="lg:col-span-7">
              {activeTrafficColor ? (
                <div className="p-8 rounded-3xl glass-panel border border-white/10 animate-fade-in">
                  <div className="flex items-center gap-3 mb-6">
                    <span className={`w-4 h-4 rounded-full ${
                      activeTrafficColor === "green" ? "bg-emerald-500" : activeTrafficColor === "yellow" ? "bg-amber-400" : "bg-red-500"
                    }`} />
                    <h3 className="font-display font-black text-2xl text-white">
                      {TRAFFIC_LIGHT_DATA[activeTrafficColor].name}
                    </h3>
                  </div>

                  <p className="text-base text-cyan-300 font-semibold mb-6">
                    {TRAFFIC_LIGHT_DATA[activeTrafficColor].status}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Symptoms Column */}
                    <div>
                      <h4 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-3">Señales / Síntomas</h4>
                      <ul className="space-y-2">
                        {TRAFFIC_LIGHT_DATA[activeTrafficColor].symptoms.map((s, idx) => (
                          <li key={idx} className="text-xs text-slate-300 flex items-start gap-1.5 leading-relaxed">
                            <span className="text-red-400 font-bold shrink-0">•</span>
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Recommendations Column */}
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                      <h4 className="text-xs uppercase tracking-widest font-bold text-emerald-400 mb-3">Qué hacer de inmediato</h4>
                      <ul className="space-y-2">
                        {TRAFFIC_LIGHT_DATA[activeTrafficColor].recommendations.map((r, idx) => (
                          <li key={idx} className="text-xs text-slate-200 flex items-start gap-1.5 leading-relaxed font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center p-12 border border-dashed border-white/10 rounded-3xl">
                  <p className="text-sm text-slate-500">Selecciona algún color del semáforo para ver el protocolo sugerido.</p>
                </div>
              )}
            </div>

          </div>
        </section>


        {/* 4. FACTORES PROTECTORES */}
        <section id="protectores" className="py-24 border-t border-white/10 relative overflow-hidden">
          {/* Ambient glow */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />
          
          <div className="text-center max-w-3xl mx-auto mb-16 relative px-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-4">
              🛡️ Escudos del Bienestar
            </span>
            <h2 className={`${getHeadingSizeClass(1)} text-white mt-1 mb-6 tracking-tight bg-clip-text bg-gradient-to-r from-white via-slate-100 to-emerald-200`}>
              Factores Protectores
            </h2>
            <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed font-light">
              Nuestros amortiguadores psicológicos y sociales. Fortalecer estos factores te protege activamente contra las crisis emocionales y fortalece tu resiliencia diaria.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto px-4">
            {PROTECTIVE_FACTORS.map((fact, idx) => (
              <div
                key={idx}
                className="group p-8 md:p-10 rounded-3xl bg-slate-900/40 border border-white/15 hover:border-emerald-500/50 hover:bg-slate-900/60 transition-all duration-300 flex flex-col items-center text-center shadow-xl select-none relative"
              >
                {/* Glowing decorative background pattern on hover */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                
                {/* Extra large stylized icon container */}
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-tr ${fact.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-xl shadow-black/45 border border-white/20 relative`}>
                  {/* Outer breathing ring */}
                  <div className="absolute -inset-1.5 rounded-2xl border-2 border-emerald-500/20 group-hover:border-emerald-500/50 group-hover:scale-105 transition-all duration-300 pointer-events-none" />
                  {renderIcon(fact.icon, "w-10 h-10 text-white drop-shadow-md")}
                </div>

                <h3 className="font-display font-black text-xl md:text-2xl text-white tracking-tight group-hover:text-emerald-300 transition-colors">
                  {fact.name}
                </h3>
                
                <p className="text-sm md:text-base text-slate-300 mt-4 leading-relaxed font-normal">
                  {fact.desc}
                </p>
              </div>
            ))}
          </div>
        </section>


        {/* 5. FACTORES DE RIESGO */}
        <section id="riesgos" className="py-24 border-t border-white/10">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-rose-400 font-bold">Zonas de cuidado</span>
            <h2 className={`${getHeadingSizeClass(2)} text-white mt-1 mb-4`}>Factores de Riesgo</h2>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              Señales y hábitos que aumentan la vulnerabilidad. Reconocerlos a tiempo es el primer paso para protegerte y prevenirlos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {RISK_FACTORS.map((risk, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl border bg-slate-950/40 transition-all hover:bg-slate-900/60 border-white/5 flex gap-4 items-start"
              >
                <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 shrink-0">
                  <XCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-white">{risk.name}</h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {risk.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* 6. PREVENCIÓN DEL SUICIDIO */}
        <section id="prevencion" className="py-24 border-t border-white/10">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-300 font-bold">Unión y Resiliencia</span>
            <h2 className={`${getHeadingSizeClass(2)} text-white mt-1 mb-4`}>Hablemos de Prevención</h2>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              El suicidio es prevenible. Derribemos barreras mediante el amor, el diálogo empático y el apoyo médico oportuno.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            
            {/* Visual Panel positive */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-indigo-950/40 via-purple-950/40 to-slate-900/40 border border-white/10 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-6">
                  <HeartPulse className="w-4 h-4 text-cyan-300 animate-pulse" />
                  Mensajes de Esperanza Viva
                </div>
                
                <h3 className="font-display font-extrabold text-2xl text-white mb-4">
                  Tu vida importa profundamente
                </h3>
                
                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  Todos pasamos por tormentas emocionales. El dolor de hoy es transitorio, no define tu destino. Buscar contención profesional es un acto de valentía extraordinario que abre camino a tu sanación.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5">
                  <span className="text-xs font-bold text-cyan-400">Atención 24/7</span>
                  <p className="text-[10px] text-slate-400 mt-1">Línea gratuita *4141 atendida por psicólogos.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5">
                  <span className="text-xs font-bold text-emerald-400">Fácil Acceso</span>
                  <p className="text-[10px] text-slate-400 mt-1">Atención inmediata en Urgencias de Chañaral.</p>
                </div>
              </div>
            </div>

            {/* List panel */}
            <div className="space-y-4">
              {SUICIDE_PREVENTION_MESSAGES.map((msg, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl glass-panel border border-white/5 hover:border-cyan-500/30 transition-all flex gap-4"
                >
                  <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
                    <Smile className="w-5 h-5 text-cyan-300" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base text-white">{msg.title}</h4>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      {msg.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>


        {/* 7. ¿CÓMO AYUDAR? - PASOS */}
        <section id="ayudar" className="py-24 border-t border-white/10">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Guía de Acción Ciudadana</span>
            <h2 className={`${getHeadingSizeClass(2)} text-white mt-1 mb-4`}>¿Cómo ayudar a alguien?</h2>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              Si detectas que un ser querido o vecino de Chañaral está sufriendo, sigue este protocolo de cuatro pasos para salvar su vida.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {HOW_TO_HELP_STEPS.map((step, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-900/40 border border-white/5 flex flex-col justify-between relative overflow-hidden"
              >
                {/* Large index */}
                <span className="absolute -top-2 -right-2 text-7xl font-display font-black text-white/5 pointer-events-none">
                  {idx + 1}
                </span>

                <div>
                  <div className="text-2xl mb-4">{step.num}</div>
                  <h3 className="font-display font-extrabold text-lg text-white">{step.title}</h3>
                  <span className="text-[10px] text-cyan-300 uppercase font-mono tracking-wider font-semibold block mt-1">{step.short}</span>
                  <p className="text-xs text-slate-300 mt-4 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* 8. ¿DÓNDE PEDIR AYUDA? - CONTACTOS DE EMERGENCIA */}
        <section id="ayuda-directa" className="py-24 border-t border-white/10">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-rose-400">Fonos y Direcciones de Urgencia</span>
            <h2 className={`${getHeadingSizeClass(2)} text-white mt-1 mb-4`}>¿Dónde pedir ayuda en Chañaral?</h2>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              Dispones de líneas gratuitas y de servicios presenciales listos para cuidarte sin juicio y con absoluta confidencialidad.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EMERGENCY_CONTACTS.map((contact, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl glass-panel border border-white/10 flex flex-col justify-between hover:border-indigo-500/30 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-extrabold text-lg text-white">{contact.name}</h3>
                    <span className="px-3 py-1 rounded-full bg-white/10 text-cyan-300 text-xs font-mono font-bold">
                      {contact.number}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {contact.desc}
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    href={contact.phoneUrl}
                    className={`w-full py-3 rounded-xl font-bold text-center text-xs text-white flex items-center justify-center gap-2 transition-all cursor-pointer bg-gradient-to-r ${contact.color}`}
                  >
                    <Phone className="w-4 h-4 text-white" />
                    {contact.action}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* 9. JUEGOS INTERACTIVOS (SECCIÓN FAVORITA) */}
        <section id="juegos" className="py-24 border-t border-white/10">
          <InteractiveGames />
        </section>


        {/* 10. RESPIRA CONMIGO (RESPIRADOR ANIMADO) */}
        <section id="respira" className="py-24 border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 text-left flex flex-col justify-center">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Pausa Mental Consciente</span>
              <h2 className={`${getHeadingSizeClass(2)} text-white mt-1 mb-4`}>Estabiliza tus Latidos</h2>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Cuando sientas nerviosismo, taquicardia o pensamientos rumiantes, haz una pausa de 2 minutos y sigue el ritmo de nuestro respirador.
              </p>
              <div className="space-y-3.5 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded bg-blue-500/10 flex items-center justify-center text-blue-400 font-bold font-mono">1</div>
                  <span>Inhala por la nariz sintiendo el aire fresco (4 segundos).</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded bg-purple-500/10 flex items-center justify-center text-purple-400 font-bold font-mono">2</div>
                  <span>Sostén el aire con calma estabilizando tu mente (4 segundos).</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold font-mono">3</div>
                  <span>Exhala por la boca liberando tensiones (4 segundos).</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BreathingGuide />
            </div>

          </div>
        </section>


        {/* 11. CHATBOT AURA (IA) */}
        <section id="aura" className="py-24 border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7">
              <AuraChatbot accessibilityConfig={accessConfig} />
            </div>

            <div className="lg:col-span-5 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Inteligencia Artificial de Apoyo</span>
              <h2 className={`${getHeadingSizeClass(2)} text-white mt-1 mb-4`}>Conversa con AURA</h2>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                AURA es nuestro asistente virtual inteligente disponible 24/7. Te escuchará con empatía, te sugerirá actividades sanas de autocuidado y responderá tus dudas de salud mental al instante.
              </p>
              <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-slate-300">
                <p className="font-bold text-indigo-300 mb-1">🔒 Tu privacidad está resguardada</p>
                Las conversaciones con AURA son absolutamente anónimas, encriptadas y no se vinculan a tu identidad civil.
              </div>
            </div>

          </div>
        </section>


        {/* 12. MAPA DE CHAÑARAL */}
        <section id="mapa" className="py-24 border-t border-white/10">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Geolocalización Comunitaria</span>
            <h2 className={`${getHeadingSizeClass(2)} text-white mt-1 mb-4`}>Puntos de Apoyo Presencial</h2>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              Ubica físicamente los centros de atención y redes de salud mental en la comuna de Chañaral.
            </p>
          </div>

          <ChañaralMap />
        </section>


        {/* 13. COMPARTE EL BIENESTAR - QR / SOCIAL NETWORKS */}
        <section id="compartir" className="py-24 border-t border-white/10 text-center max-w-md mx-auto">
          <div className="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto mb-4">
            <Share2 className="w-6 h-6 text-cyan-400 animate-pulse" />
          </div>

          <h2 className={`${getHeadingSizeClass(3)} text-white mb-2`}>
            Ayúdanos a Difundir la Salud Mental
          </h2>
          
          <p className="text-xs text-slate-400 mb-8 leading-relaxed">
            Un simple enlace puede recordarle a un familiar, colega o vecino de Chañaral que no está solo y que hay ayuda disponible a un toque.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {/* WhatsApp share */}
            <a
              href={`https://api.whatsapp.com/send?text=Hola,%20quiero%20compartir%20contigo%20esta%20valiosa%20herramienta%20gratuita%20de%20apoyo%20en%20salud%20mental%20y%20autocuidado%20para%20la%20comunidad%20de%20Chañaral.%20¡Revísala!%20${encodeURIComponent(window.location.href)}`}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-slate-950 text-xs font-bold flex items-center gap-1.5 transition-all hover:scale-105 cursor-pointer shadow-lg shadow-[#25D366]/10"
            >
              WhatsApp
            </a>

            {/* Facebook share */}
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-full bg-[#1877F2] hover:bg-[#166fe5] text-white text-xs font-bold flex items-center gap-1.5 transition-all hover:scale-105 cursor-pointer shadow-lg shadow-[#1877F2]/10"
            >
              <Facebook className="w-4 h-4 fill-current text-white" />
              Facebook
            </a>

            {/* Copy Link button */}
            <button
              onClick={copyLink}
              className="px-4 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 border border-white/10 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              {copied ? "¡Copiado!" : "Copiar Enlace"}
            </button>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="w-full bg-slate-950 border-t border-white/10 py-12 px-4 z-20 relative text-center">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-left border-b border-white/5 pb-8 mb-8">
          
          {/* Col 1 */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Stethoscope className="w-5 h-5 text-indigo-400" />
              <span className="font-display font-black text-sm text-white tracking-widest">RED DE SALUD LOCAL</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Hospital Dr. Jerónimo Méndez Arancibia<br />
              Arturo Prat N°1000, Chañaral, Región de Atacama.<br />
              Comprometidos con el bienestar físico y psíquico de nuestra querida comuna.
            </p>
          </div>

          {/* Col 2 */}
          <div>
            <span className="font-display font-bold text-xs text-indigo-400 uppercase tracking-widest block mb-3">Portal de Promoción</span>
            <p className="text-xs text-slate-400 leading-relaxed">
              Iniciativa comunitaria para la psicoeducación, desmitificación de trastornos de salud mental y facilitación de canales de urgencia médica en situaciones de vulnerabilidad emocional.
            </p>
          </div>

          {/* Col 3 */}
          <div>
            <span className="font-display font-bold text-xs text-indigo-400 uppercase tracking-widest block mb-3">Equipo Técnico</span>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              Desarrollado y Supervisado por:<br />
              <b className="text-white">Eduardo Guiñez</b><br />
              Psicólogo Clínico<br />
              Hospital Dr. Jerónimo Méndez Arancibia, Chañaral.
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 font-mono">
          <span>© 2026 Portal Comunitario de Promoción de la Salud Mental de Chañaral. Todos los derechos reservados.</span>
          <span className="mt-2 sm:mt-0">Diseñado con dedicación y optimismo para la comunidad.</span>
        </div>
      </footer>

    </div>
  );
}
