"use client";
import { useEffect, useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const flashcards = [
  { term: "AI (Artificial Intelligence)", definition: "Sistemas que simulan inteligencia humana." },
  { term: "ML (Machine Learning)", definition: "Subcampo de AI que aprende patrones de datos." },
  { term: "Deep Learning", definition: "ML basado en redes neuronales profundas." },
  { term: "Supervised Learning", definition: "Entrenamiento con datos etiquetados." },
  { term: "Unsupervised Learning", definition: "Encuentra patrones en datos sin etiquetas." },
  { term: "Reinforcement Learning", definition: "Aprendizaje por recompensas y penalizaciones." },
  { term: "Feature", definition: "Variable de entrada usada para entrenar un modelo." },
  { term: "Label", definition: "Valor esperado o resultado a predecir." },
  { term: "Overfitting", definition: "Modelo que aprende demasiado los datos de entrenamiento." },
  { term: "Underfitting", definition: "Modelo demasiado simple que no aprende patrones." },
  { term: "Accuracy / F1 Score", definition: "Métricas de rendimiento; F1 equilibra precisión y recall." },
  { term: "Foundation Model (FM)", definition: "Modelo grande preentrenado que sirve como base." },
  { term: "LLM (Large Language Model)", definition: "Modelo fundacional enfocado en lenguaje natural." },
  { term: "Embedding", definition: "Representación vectorial de texto o imagen." },
  { term: "Tokenization", definition: "Dividir texto en unidades manejables (tokens)." },
  { term: "Transformer", definition: "Arquitectura base de los LLMs modernos." },
  { term: "Prompt", definition: "Instrucción o texto de entrada a un LLM." },
  { term: "Prompt Engineering", definition: "Optimización del prompt para mejorar respuestas." },
  { term: "Fine-Tuning", definition: "Ajuste de pesos del modelo con datos específicos." },
  { term: "RAG (Retrieval-Augmented Generation)", definition: "Combina búsqueda (retrieval) con generación (LLM)." },
  { term: "Knowledge Base (Bedrock)", definition: "Fuente vectorizada usada en RAG para grounding." },
  { term: "Bedrock Guardrails", definition: "Filtra contenido inseguro o sensible en respuestas de modelos." },
  { term: "Bedrock Agents", definition: "Flujos orquestados con razonamiento paso a paso." },
  { term: "SageMaker JumpStart", definition: "Catálogo de modelos ML y GenAI preconfigurados." },
  { term: "SageMaker Clarify", definition: "Detecta sesgos y explica decisiones de modelos ML." },
  { term: "SageMaker Model Monitor", definition: "Supervisa drift o degradación de modelos." },
  { term: "SageMaker Feature Store", definition: "Repositorio centralizado de features reutilizables." },
  { term: "SageMaker Canvas", definition: "Interfaz no-code para construir modelos ML." },
  { term: "Amazon Comprehend", definition: "Analiza texto para sentimientos, temas o entidades." },
  { term: "Amazon Transcribe", definition: "Convierte audio en texto." },
  { term: "Amazon Translate", definition: "Traducción automática entre idiomas." },
  { term: "Amazon Polly", definition: "Texto a voz (TTS)." },
  { term: "Amazon Rekognition", definition: "Análisis de imágenes y video." },
  { term: "Amazon Textract", definition: "Extrae texto de documentos (OCR)." },
  { term: "Amazon Lex", definition: "Construcción de chatbots conversacionales." },
  { term: "Amazon Kendra", definition: "Búsqueda inteligente de información empresarial." },
  { term: "Amazon Bedrock", definition: "Servicio serverless para usar FMs de múltiples vendors." },
  { term: "Responsible AI", definition: "Desarrollo ético: justo, transparente y seguro." },
  { term: "Bias / Fairness", definition: "Evitar discriminación o sesgos no deseados." },
  { term: "Explainability", definition: "Capacidad de entender cómo decide un modelo." },
  { term: "Human-in-the-Loop (A2I)", definition: "Intervención humana para revisar resultados de AI." },
  { term: "Model Card", definition: "Documento que resume propósito y limitaciones de un modelo." },
  { term: "IAM", definition: "Control de acceso basado en roles y principio de menor privilegio." },
  { term: "KMS", definition: "Servicio de cifrado y gestión de claves de seguridad." },
  { term: "CloudTrail", definition: "Auditoría de llamadas API (quién, qué, cuándo)." },
  { term: "GuardDuty", definition: "Servicio de detección de amenazas y anomalías." },
  { term: "Secrets Manager", definition: "Almacenamiento seguro de contraseñas o tokens." },
  { term: "Data Residency", definition: "Ubicación donde se almacenan los datos (cumplimiento)." },
  { term: "Well-Architected AI Lens", definition: "Buenas prácticas AWS para soluciones AI seguras." },
  { term: "Hallucination", definition: "Respuesta incorrecta generada por un LLM sin base real." },
  { term: "Latency", definition: "Tiempo de respuesta de un modelo en producción." },
  { term: "Drift", definition: "Cambio en los datos o desempeño del modelo con el tiempo." }
];

function useShuffled(length: number, seed: number) {
  return useMemo(() => {
    const arr = Array.from({ length }, (_, i) => i);
    // Seeded Fisher–Yates
    let s = seed || 1;
    const rand = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [length, seed]);
}

export default function Flashcards() {
  const [mode, setMode] = useState<"grid" | "study">("grid");
  const [seed, setSeed] = useState(1);
  const order = useShuffled(flashcards.length, seed);

  // GRID state
  const [flipped, setFlipped] = useState(Array(flashcards.length).fill(false));

  // STUDY state
  const [index, setIndex] = useState(0);
  const [showDef, setShowDef] = useState(false);
  const [known, setKnown] = useState<Set<number>>(new Set());

  const currentIdx = order[index];
  const progress = Math.round(((index + 1) / flashcards.length) * 100);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (mode !== "study") return;
      if (e.key === " ") { e.preventDefault(); setShowDef((v) => !v); }
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
      if (e.key.toLowerCase() === "k") markKnown();
      if (e.key.toLowerCase() === "u") markUnknown();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, index, order]);

  const toggleCard = (i: number) => {
    setFlipped((prev) => {
      const u = [...prev];
      u[i] = !u[i];
      return u;
    });
  };

  const reshuffle = () => {
    setSeed((s) => s + 1);
    setIndex(0);
    setShowDef(false);
    setKnown(new Set());
  };

  const next = () => {
    setShowDef(false);
    setIndex((i) => (i + 1 < flashcards.length ? i + 1 : i));
  };

  const prev = () => {
    setShowDef(false);
    setIndex((i) => (i - 1 >= 0 ? i - 1 : i));
  };

  const markKnown = () => {
    setKnown((k) => new Set(k).add(currentIdx));
    next();
  };

  const markUnknown = () => {
    // Move current card to end by increasing seed slightly and re-creating order feel
    setSeed((s) => s + 7);
    setShowDef(false);
    setIndex((i) => (i + 1 < flashcards.length ? i + 1 : i));
  };

  return (
    <div className="p-6 space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={() => setMode((m) => (m === "grid" ? "study" : "grid"))}>
          {mode === "grid" ? "Entrar en modo estudio" : "Volver a modo grid"}
        </Button>
        <Button variant="secondary" onClick={reshuffle}>Barajar aleatoriamente</Button>
        {mode === "study" && (
          <div className="flex items-center gap-2">
            <Button onClick={prev} variant="outline">Prev</Button>
            <Button onClick={() => setShowDef((v) => !v)} variant="default">Flip</Button>
            <Button onClick={next} variant="outline">Next</Button>
            <Button onClick={markKnown} variant="success">Lo sé (K)</Button>
            <Button onClick={markUnknown} variant="destructive">De nuevo (U)</Button>
          </div>
        )}
      </div>

      {mode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {flashcards.map((card, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              onClick={() => toggleCard(i)}
              className="cursor-pointer"
            >
              <Card className="bg-gray-900 text-white border-gray-700 shadow-xl rounded-2xl h-40 flex items-center justify-center text-center">
                <CardContent>
                  {flipped[i] ? (
                    <motion.p
                      initial={{ rotateY: 180, opacity: 0 }}
                      animate={{ rotateY: 0, opacity: 1 }}
                      transition={{ duration: 0.4 }}
                      className="text-gray-300 text-sm"
                    >
                      {card.definition}
                    </motion.p>
                  ) : (
                    <motion.h3
                      initial={{ rotateY: -180, opacity: 0 }}
                      animate={{ rotateY: 0, opacity: 1 }}
                      transition={{ duration: 0.4 }}
                      className="text-blue-400 text-lg font-semibold"
                    >
                      {card.term}
                    </motion.h3>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        // STUDY MODE UI
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-300">
              Tarjeta {index + 1} de {flashcards.length} · Progreso {progress}% · Conocidas {known.size}
            </div>
            <div className="w-48 h-2 bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <motion.div
            key={currentIdx + (showDef ? "-def" : "-term")}
            initial={{ rotateY: -180, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="cursor-pointer"
            onClick={() => setShowDef((v) => !v)}
          >
            <Card className="bg-gray-900 text-white border-gray-700 shadow-2xl rounded-2xl h-64 flex items-center justify-center text-center">
              <CardContent>
                {showDef ? (
                  <p className="text-gray-200 text-base max-w-2xl mx-auto">
                    {flashcards[currentIdx].definition}
                  </p>
                ) : (
                  <h3 className="text-blue-400 text-2xl font-semibold max-w-2xl mx-auto">
                    {flashcards[currentIdx].term}
                  </h3>
                )}
              </CardContent>
            </Card>
          </motion.div>

          <div className="flex flex-wrap items-center gap-2">
            <Button onClick={prev} variant="outline">Prev</Button>
            <Button onClick={() => setShowDef((v) => !v)} variant="default">Flip (Space)</Button>
            <Button onClick={next} variant="outline">Next</Button>
            <Button onClick={markKnown} variant="success">Lo sé (K)</Button>
            <Button onClick={markUnknown} variant="destructive">De nuevo (U)</Button>
          </div>
        </div>
      )}

      <p className="text-xs text-gray-400">
        Atajos: Space = Voltear · 
        ← / → = Anterior / Siguiente · K = Lo sé · U = De nuevo
      </p>
    </div>
  );
}
