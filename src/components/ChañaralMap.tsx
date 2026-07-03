import React, { useState } from "react";
import { MapPin, Phone, Clock, Navigation, Map as MapIcon, Compass } from "lucide-react";

interface Landmark {
  id: string;
  name: string;
  type: "hospital" | "cesfam" | "urgencia" | "naturaleza";
  coords: { x: number; y: number }; // Percentage values for SVG mapping
  address: string;
  phone: string;
  hours: string;
  desc: string;
}

export default function ChañaralMap() {
  const [selectedLandmark, setSelectedLandmark] = useState<Landmark | null>({
    id: "hospital",
    name: "Hospital Dr. Jerónimo Méndez Arancibia",
    type: "hospital",
    coords: { x: 55, y: 50 },
    address: "Arturo Prat N°1000, Chañaral",
    phone: "+56 52 246 3200",
    hours: "Atención General 24 Horas",
    desc: "Principal centro hospitalario de la comuna de Chañaral. Cuenta con programas especializados de salud mental, apoyo psicológico de urgencia y control clínico permanente."
  });

  const landmarks: Landmark[] = [
    {
      id: "hospital",
      name: "Hospital Dr. Jerónimo Méndez Arancibia",
      type: "hospital",
      coords: { x: 55, y: 50 },
      address: "Arturo Prat N°1000, Chañaral",
      phone: "+56 52 246 3200",
      hours: "Atención General 24 Horas",
      desc: "Principal centro hospitalario de la comuna de Chañaral. Cuenta con programas especializados de salud mental, apoyo de urgencia y control clínico permanente."
    },
    {
      id: "cesfam",
      name: "CESFAM Dr. Luis Herrera",
      type: "cesfam",
      coords: { x: 45, y: 65 },
      address: "Almirante Latorre S/N, Chañaral",
      phone: "+56 52 246 3250",
      hours: "Lunes a Viernes 08:00 a 17:00",
      desc: "Centro de Salud Familiar enfocado en la promoción, prevención y terapia psicológica comunitaria. Excelente equipo de asistentes sociales y psicólogos."
    },
    {
      id: "urgencia",
      name: "Servicio de Urgencia (Hospital Chañaral)",
      type: "urgencia",
      coords: { x: 58, y: 48 },
      address: "Arturo Prat N°1000 (Anexo Urgencia)",
      phone: "131 (SAMU)",
      hours: "24 Horas / 365 días",
      desc: "Unidad de emergencias médicas de alta resolutividad. Acude de inmediato si experimentas desborde emocional severo, crisis de pánico grave o ideas de autolesión."
    },
    {
      id: "pandeazucar",
      name: "Parque Nacional Pan de Azúcar",
      type: "naturaleza",
      coords: { x: 75, y: 25 },
      address: "Norte de Chañaral (Ruta C-120)",
      phone: "CONAF Atacama",
      hours: "09:00 a 18:00",
      desc: "Espacio de desconexión y sanación en la naturaleza. El contacto con la biodiversidad del desierto costero y las olas es un excelente factor protector natural para calmar el estrés."
    }
  ];

  return (
    <div className="rounded-3xl glass-panel border border-white/10 overflow-hidden shadow-2xl p-6 text-white grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Visual map: 12 cols span */}
      <div className="lg:col-span-7 flex flex-col justify-between">
        <div className="mb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Compass className="w-3.5 h-3.5" /> Mapa Interactivo Comunal
          </div>
          <p className="text-xs text-slate-400">
            Haz clic en los puntos interactivos del mapa para conocer los centros de salud de Chañaral donde recibirás contención y tratamiento profesional.
          </p>
        </div>

        {/* SVG Map Canvas */}
        <div className="relative w-full aspect-[4/3] rounded-2xl border border-white/5 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 overflow-hidden shadow-inner flex items-center justify-center">
          
          {/* Custom Stylized Vector Background of Chañaral coastline */}
          <svg viewBox="0 0 400 300" className="absolute inset-0 w-full h-full opacity-60">
            {/* Sea */}
            <path d="M0,0 L140,0 C120,60 110,120 150,180 C180,220 150,270 140,300 L0,300 Z" fill="rgba(30, 41, 59, 0.4)" />
            <path d="M0,0 L130,0 C115,55 105,115 145,175 C175,215 145,265 135,300 L0,300 Z" fill="rgba(14, 116, 144, 0.15)" />
            
            {/* Coastal border */}
            <path d="M140,0 C120,60 110,120 150,180 C180,220 150,270 140,300" fill="none" stroke="rgba(34, 211, 238, 0.3)" strokeWidth="2" strokeDasharray="4,4" />
            
            {/* Desert Hills */}
            <path d="M300,100 Q350,120 400,150 L400,300 L250,300 Z" fill="rgba(245, 158, 11, 0.05)" />
            <path d="M200,200 Q280,180 350,250 L400,250 L400,300 L180,300 Z" fill="rgba(245, 158, 11, 0.03)" />
            
            {/* Grid references for premium high-tech UI */}
            <line x1="100" y1="0" x2="100" y2="300" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
            <line x1="200" y1="0" x2="200" y2="300" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
            <line x1="300" y1="0" x2="300" y2="300" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
            <line x1="0" y1="100" x2="400" y2="100" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
            <line x1="0" y1="200" x2="400" y2="200" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
            
            {/* Ocean text */}
            <text x="35" y="150" fill="rgba(34, 211, 238, 0.25)" fontSize="10" fontFamily="monospace" letterSpacing="2">OCEANO PACIFICO</text>
            <text x="170" y="270" fill="rgba(255, 255, 255, 0.15)" fontSize="9" fontFamily="sans-serif">Comuna Chañaral</text>
            <text x="300" y="50" fill="rgba(245, 158, 11, 0.15)" fontSize="9" fontFamily="sans-serif">Desierto de Atacama</text>
          </svg>

          {/* Compass rose */}
          <div className="absolute top-4 left-4 opacity-40 flex items-center gap-1 text-[10px] font-mono">
            <Compass className="w-4 h-4 text-cyan-400" />
            <span>N</span>
          </div>

          {/* Hotspots / Markers */}
          {landmarks.map((spot) => {
            const isSelected = selectedLandmark?.id === spot.id;
            return (
              <button
                key={spot.id}
                onClick={() => setSelectedLandmark(spot)}
                className="absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 hover:scale-125 focus:outline-none cursor-pointer"
                style={{ left: `${spot.coords.x}%`, top: `${spot.coords.y}%` }}
              >
                {/* Ping shadow */}
                <div className={`absolute -inset-2.5 rounded-full animate-ping opacity-30 ${
                  spot.type === "hospital" ? "bg-red-500" : spot.type === "urgencia" ? "bg-amber-400" : spot.type === "cesfam" ? "bg-emerald-500" : "bg-cyan-400"
                }`} />

                {/* Point */}
                <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 border-slate-950 shadow-md ${
                  isSelected ? "scale-115 text-white ring-4 ring-white/25" : "text-white"
                } ${
                  spot.type === "hospital" ? "bg-red-500" : spot.type === "urgencia" ? "bg-amber-500" : spot.type === "cesfam" ? "bg-emerald-500" : "bg-cyan-500"
                }`}>
                  <MapPin className="w-3.5 h-3.5" />
                </div>

                {/* Compact tooltip */}
                <span className="absolute top-7 left-1/2 -translate-x-1/2 bg-slate-950/90 text-[9px] font-bold px-1.5 py-0.5 rounded-md border border-white/10 whitespace-nowrap opacity-80 pointer-events-none shadow">
                  {spot.id === "hospital" ? "Hospital" : spot.id === "cesfam" ? "CESFAM" : spot.id === "urgencia" ? "Urgencias" : "Pan de Azúcar"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Information Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between">
        {selectedLandmark ? (
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/5 h-full flex flex-col justify-between animate-fade-in">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-3 h-3 rounded-full ${
                  selectedLandmark.type === "hospital" ? "bg-red-500" : selectedLandmark.type === "urgencia" ? "bg-amber-500" : selectedLandmark.type === "cesfam" ? "bg-emerald-500" : "bg-cyan-500"
                }`} />
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {selectedLandmark.type === "hospital" ? "Centro Hospitalario" : selectedLandmark.type === "urgencia" ? "Urgencia 24/7" : selectedLandmark.type === "cesfam" ? "Salud Familiar" : "Espacio Natural"}
                </span>
              </div>

              <h3 className="font-display font-extrabold text-xl text-white mb-3">
                {selectedLandmark.name}
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                {selectedLandmark.desc}
              </p>

              <div className="space-y-2.5 text-xs text-slate-400 border-t border-white/5 pt-4">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{selectedLandmark.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{selectedLandmark.hours}</span>
                </div>
                <div className="flex items-center gap-2.5 font-semibold text-slate-300">
                  <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{selectedLandmark.phone}</span>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={selectedLandmark.phone.startsWith("+") || selectedLandmark.phone.match(/^\d+$/) ? `tel:${selectedLandmark.phone.replace(/\s+/g, '')}` : "tel:*4141"}
                className={`w-full py-3 rounded-xl font-bold text-center text-xs text-white flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  selectedLandmark.type === "hospital" 
                    ? "bg-red-600 hover:bg-red-700 shadow-md shadow-red-500/10" 
                    : selectedLandmark.type === "urgencia"
                      ? "bg-amber-500 hover:bg-amber-600 shadow-md shadow-amber-500/10"
                      : "bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-500/10"
                }`}
              >
                <Phone className="w-3.5 h-3.5" />
                Llamar a {selectedLandmark.id === "hospital" ? "Hospital" : selectedLandmark.id === "cesfam" ? "Centro de Salud" : "Urgencias / *4141"}
              </a>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 border border-dashed border-white/10 rounded-2xl">
            <Compass className="w-8 h-8 text-slate-600 animate-spin-slow mb-2" />
            <p className="text-xs text-slate-500">Selecciona algún punto en el mapa de Chañaral para ver detalles.</p>
          </div>
        )}
      </div>

    </div>
  );
}
