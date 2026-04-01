import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import type { MiniGameResult } from "@/types/gamificacion";
import { getMiniGameReward, XP_AMOUNTS } from "@/lib/xpConfig";

interface Props {
  onComplete: (result: MiniGameResult) => void;
}

interface Question {
  symptom: string;
  emoji: string;
  options: string[];
  correct: number;
}

const QUESTIONS: Question[] = [
  { symptom: "Hojas amarillas desde la base", emoji: "🍂", options: ["Falta de nitrogeno", "Exceso de agua", "Plaga de acaros", "Falta de sol"], correct: 0 },
  { symptom: "Manchas marrones circulares en hojas", emoji: "🍁", options: ["Quemadura solar", "Hongo (antracnosis)", "Deficiencia de potasio", "Exceso de fertilizante"], correct: 1 },
  { symptom: "Hojas enrolladas hacia arriba", emoji: "🌿", options: ["Falta de calcio", "Viento excesivo", "Estres hidrico", "Temperatura alta"], correct: 2 },
  { symptom: "Puntos blancos algodonosos", emoji: "🌱", options: ["Mosca blanca", "Moho polvoriento", "Cochinilla", "Sales minerales"], correct: 2 },
  { symptom: "Raices oscuras y blandas", emoji: "🪴", options: ["Nematodos", "Falta de oxigeno", "Pudricion radicular", "pH muy bajo"], correct: 2 },
  { symptom: "Crecimiento lento, hojas palidas", emoji: "☘️", options: ["Falta de hierro", "Falta de fosforo", "Exceso de sombra", "Suelo compactado"], correct: 1 },
  { symptom: "Bordes de hojas quemados", emoji: "🍃", options: ["Exceso de fertilizante", "Falta de agua", "Toxicidad de boro", "Quemadura por sal"], correct: 0 },
  { symptom: "Tallos debiles y alargados", emoji: "🌾", options: ["Falta de luz (etiolacion)", "Exceso de nitrogeno", "Falta de calcio", "Riego excesivo"], correct: 0 },
];

export function JuegoDiagnostico({ onComplete }: Props) {
  const [questions] = useState(() => {
    const shuffled = [...QUESTIONS].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 4);
  });
  const [currentQ, setCurrentQ] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const startTime = Date.now();

  const q = questions[currentQ];

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    setShowResult(true);
    if (idx === q.correct) setCorrect((c) => c + 1);

    setTimeout(() => {
      if (currentQ + 1 >= questions.length) {
        const newCorrect = idx === q.correct ? correct + 1 : correct;
        const puntuacion = Math.round((newCorrect / questions.length) * 100);
        const { xp, monedas } = getMiniGameReward(XP_AMOUNTS.minijuego_diagnostico, puntuacion);
        onComplete({ puntuacion, tiempoMs: Date.now() - startTime, xpGanado: xp, monedasGanadas: monedas });
      } else {
        setCurrentQ((c) => c + 1);
        setSelected(null);
        setShowResult(false);
      }
    }, 1200);
  };

  return (
    <div className="space-y-4">
      {/* Progress dots */}
      <div className="flex items-center justify-center gap-2">
        {questions.map((_, i) => (
          <div
            key={i}
            className="h-2 w-2 rounded-full transition-colors"
            style={{
              background: i < currentQ ? "#4caf50" : i === currentQ ? "#2e7d32" : "#e0e0e0",
            }}
          />
        ))}
        <span className="text-[10px] font-bold text-muted-foreground ml-2">
          {correct}/{currentQ} correctas
        </span>
      </div>

      {/* Question */}
      <motion.div
        key={currentQ}
        className="text-center"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="text-4xl mb-2 block">{q.emoji}</span>
        <p className="text-sm font-serif font-bold text-foreground mb-1">
          Sintoma detectado:
        </p>
        <p className="text-sm text-muted-foreground mb-4">
          "{q.symptom}"
        </p>
        <p className="text-xs font-semibold text-[#2e7d32] mb-3">
          ¿Cual es el diagnostico correcto?
        </p>

        <div className="grid grid-cols-1 gap-2">
          {q.options.map((opt, i) => {
            const isCorrectAnswer = i === q.correct;
            const isSelected = selected === i;
            let bg = "white";
            let border = "1px solid rgba(0,0,0,0.08)";
            let textColor = "#1a1a1a";

            if (showResult) {
              if (isCorrectAnswer) {
                bg = "#e8f5e9";
                border = "2px solid #4caf50";
                textColor = "#2e7d32";
              } else if (isSelected && !isCorrectAnswer) {
                bg = "#ffebee";
                border = "2px solid #ef5350";
                textColor = "#c62828";
              }
            }

            return (
              <motion.button
                key={i}
                className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all"
                style={{ background: bg, border, color: textColor }}
                onClick={() => handleAnswer(i)}
                disabled={selected !== null}
                whileHover={selected === null ? { scale: 1.02 } : {}}
                whileTap={selected === null ? { scale: 0.98 } : {}}
              >
                <span className="font-bold mr-2">{String.fromCharCode(65 + i)}.</span>
                {opt}
                {showResult && isCorrectAnswer && " ✓"}
                {showResult && isSelected && !isCorrectAnswer && " ✗"}
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
