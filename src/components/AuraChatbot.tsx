import React, { useState, useRef, useEffect } from "react";
import { Message, AccessibilityConfig } from "../types";
import { Send, Sparkles, User, BrainCircuit, Play, Square, Loader2, Info } from "lucide-react";

interface AuraChatbotProps {
  accessibilityConfig: AccessibilityConfig;
}

export default function AuraChatbot({ accessibilityConfig }: AuraChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: "Hola, soy AURA, tu guía comunitaria de bienestar emocional. 🌟 Aquí estoy para escucharte, darte consejos de autocuidado y acompañarte con amabilidad. ¿Cómo te sientes hoy? (Recuerda que no reemplazo a un médico profesional).",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const speakText = (text: string) => {
    if (!accessibilityConfig.speechEnabled) return;
    window.speechSynthesis.cancel();
    // Clean text of markdown characters before speaking
    const cleanText = text.replace(/[*#_`~-]/g, "");
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = "es-CL";
    window.speechSynthesis.speak(utterance);
  };

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: Message = {
      role: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const chatHistory = messages.map(m => ({
        role: m.role,
        text: m.text
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend, history: chatHistory })
      });

      const data = await res.json();
      if (res.ok && data.reply) {
        const modelMsg: Message = {
          role: 'model',
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, modelMsg]);
        speakText(data.reply);
      } else {
        throw new Error(data.error || "Ocurrió un error inesperado.");
      }
    } catch (err: any) {
      console.error(err);
      const errorMsg: Message = {
        role: 'model',
        text: `Lo siento, he tenido un pequeño percance técnico para conectarme. Pero recuerda, si estás sintiéndote muy mal, puedes llamar directamente a la línea nacional de prevención del suicidio marcando al *4141 de forma gratuita. No estás solo/a.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    { label: "🧘‍♀️ ¿Cómo calmar la ansiedad?", prompt: "¿Qué ejercicios me recomiendas para calmar la ansiedad en un momento difícil?" },
    { label: "😴 No puedo dormir", prompt: "Tengo insomnio y problemas para conciliar el sueño por las noches, ¿qué puedo hacer?" },
    { label: "📍 Ayuda en Chañaral", prompt: "¿Dónde puedo acudir a recibir ayuda presencial de salud mental en la comuna de Chañaral?" },
    { label: "🆘 Crisis emocional", prompt: "Siento mucha angustia, desesperanza extrema y que ya no puedo más, necesito orientación urgente." }
  ];

  return (
    <div id="aura-chatbot-container" className="flex flex-col h-[650px] rounded-3xl overflow-hidden glass-panel border border-white/10 shadow-2xl relative">
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-indigo-900/40 via-purple-900/40 to-slate-900/40 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <BrainCircuit className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-lg text-white">AURA</span>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-bold px-1.5 py-0.5 rounded-full border border-emerald-500/30 uppercase tracking-widest">IA Oficial</span>
            </div>
            <p className="text-xs text-slate-400">Guía de Bienestar Comunitario</p>
          </div>
        </div>

        {accessibilityConfig.speechEnabled && (
          <div className="flex gap-2">
            <button 
              onClick={() => window.speechSynthesis.cancel()} 
              className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 text-red-400 text-xs flex items-center gap-1 cursor-pointer transition-all"
              title="Silenciar audio de IA"
            >
              <Square className="w-3.5 h-3.5" /> Detener Voz
            </button>
          </div>
        )}
      </div>

      {/* Warning Alert */}
      <div className="px-4 py-2 bg-amber-500/10 border-b border-amber-500/20 flex items-center gap-2 text-[11px] text-amber-300">
        <Info className="w-4 h-4 shrink-0" />
        <span>Servicio psicoeducativo de apoyo. En emergencias vitales o crisis graves llama al <b>*4141</b> o al SAMU <b>131</b>.</span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl p-4 shadow-md transition-all ${
              m.role === 'user' 
                ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-tr-none' 
                : 'bg-slate-900/60 border border-white/5 text-slate-200 rounded-tl-none'
            }`}>
              <div className="flex items-center gap-2 mb-1">
                {m.role === 'user' ? (
                  <>
                    <User className="w-3.5 h-3.5 text-indigo-300" />
                    <span className="text-[10px] uppercase tracking-wider text-indigo-200 font-semibold">Tú</span>
                  </>
                ) : (
                  <>
                    <BrainCircuit className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="text-[10px] uppercase tracking-wider text-cyan-300 font-semibold">AURA IA</span>
                  </>
                )}
                <span className="text-[9px] text-slate-400 ml-auto">{m.timestamp}</span>
              </div>
              <p className="text-sm leading-relaxed whitespace-pre-line font-sans select-text">
                {m.text}
              </p>
              
              {m.role === 'model' && (
                <div className="mt-2.5 flex items-center justify-end">
                  <button 
                    onClick={() => speakText(m.text)}
                    className="p-1 rounded bg-white/5 hover:bg-white/15 text-[11px] text-slate-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1"
                    title="Escuchar mensaje de nuevo"
                  >
                    <Play className="w-3 h-3" /> Escuchar
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-4 rounded-tl-none max-w-[80%] flex items-center gap-2">
              <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
              <span className="text-xs text-slate-400 font-mono">AURA está pensando una respuesta cálida...</span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Quick chips */}
      <div className="p-3 border-t border-white/5 bg-slate-950/40 flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none">
        {quickPrompts.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q.prompt)}
            className="px-3 py-1.5 rounded-full text-xs bg-slate-900/60 hover:bg-indigo-900/40 border border-white/10 hover:border-indigo-500/50 text-slate-300 hover:text-white transition-all duration-300 cursor-pointer text-ellipsis overflow-hidden max-w-[220px]"
          >
            {q.label}
          </button>
        ))}
      </div>

      {/* Input area */}
      <div className="p-3 border-t border-white/10 bg-slate-950/60 flex items-center gap-2">
        <input
          id="aura-chat-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
          placeholder="Pregúntale a AURA sobre emociones, ayuda o autocuidado..."
          className="flex-1 bg-slate-900/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 placeholder-slate-500 font-sans"
          disabled={loading}
        />
        <button
          id="aura-chat-send"
          onClick={() => handleSend(input)}
          disabled={loading || !input.trim()}
          className="p-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-xl transition-all shadow-lg hover:shadow-indigo-500/20 flex items-center justify-center disabled:opacity-40 disabled:hover:scale-100 hover:scale-105 cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
