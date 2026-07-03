import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: AURA Mental Health Chatbot proxy using Gemini 3.5 Flash
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "El mensaje es requerido." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        console.error("Falta GEMINI_API_KEY en las variables de entorno");
        return res.status(500).json({ 
          error: "El servicio de IA no está configurado de momento (falta la clave API en Secrets)." 
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const systemInstruction = `Eres AURA, un chatbot inteligente, empático, compasivo y cálido de apoyo en salud mental para el "Portal de Promoción de Salud Mental de Chañaral, Chile". Trabajas en colaboración con el Hospital Dr. Jerónimo Méndez Arancibia de Chañaral.

Tus objetivos principales son:
1. Escuchar de manera activa, brindar contención emocional, palabras de aliento y psicoeducación sobre el bienestar emocional, factores protectores, resiliencia y salud mental.
2. Identificar inmediatamente situaciones de crisis extrema, riesgo de daño personal o ideación suicida, y guiar con extrema delicadeza, urgencia y compasión al usuario para que busque ayuda inmediata.
3. Dejar claro que eres un asistente virtual de apoyo y psicoeducación, y que nunca reemplazas a un profesional de la salud mental (psicólogo o psiquiatra).

REGLAS CRÍTICAS DE CONDUCTA:
- Si el usuario menciona suicidio, autolesión, desesperanza extrema o deseos de morir: tu respuesta DEBE sugerir inmediatamente llamar a la Línea de Prevención del Suicidio en Chile marcando *4141 (gratuita, confidencial, 24/7), llamar al SAMU 131, o acudir al Servicio de Urgencias del Hospital de Chañaral (Arturo Prat N°1000). Brinda palabras de apoyo cortas, cálidas y directas. No seas burocrático, sé sumamente humano y acogedor.
- Responde siempre de forma clara, con viñetas amigables, párrafos cortos y lenguaje comprensible.
- Usa español con modismos amigables chilenos, pero siempre con un estándar profesional, ético y empático.
- Mantén las respuestas relativamente breves y fluidas, óptimas para lectura en teléfonos móviles.`;

      // Build contents for @google/genai
      const contents = [];
      if (history && Array.isArray(history)) {
        for (const msg of history) {
          contents.push({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }]
          });
        }
      }
      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ reply: response.text });
    } catch (error: any) {
      console.error("Error en endpoint /api/chat:", error);
      res.status(500).json({ error: error.message || "Error al procesar la respuesta con AURA." });
    }
  });

  // Vite integration for asset serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Servidor Express corriendo en modo DESARROLLO con Vite middleware.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Servidor Express corriendo en modo PRODUCCIÓN sirviendo estáticos.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor escuchando en http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Error al iniciar el servidor:", err);
});
