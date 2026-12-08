import { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";
import {
  FaCheckCircle,
  FaExclamationCircle,
  FaTimesCircle,
} from "react-icons/fa";

const sparkles = [
  { x: -72, y: -26, delay: 0.05, size: 7 },
  { x: 76, y: -22, delay: 0.1, size: 6 },
  { x: -48, y: -38, delay: 0.15, size: 5 },
  { x: 46, y: -36, delay: 0.18, size: 7 },
  { x: -88, y: 8, delay: 0.12, size: 5 },
  { x: 88, y: 10, delay: 0.2, size: 6 },
];

function AnimatedNumber({ target }) {
  const [display, setDisplay] = useState("0.00");

  useEffect(() => {
    const controls = animate(0, target, {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplay(latest.toFixed(2));
      },
    });
    return () => controls.stop();
  }, [target]);

  return <span>{display}</span>;
}

const ResultadoFinal = ({ resultado }) => {
  if (!resultado) return null;

  const isString = typeof resultado === "string";
  const tipo = isString ? "erro" : resultado.tipo;
  const numericMedia = !isString && resultado.media ? Number(resultado.media) : 0;
  const progress = Math.min(Math.max(numericMedia / 10, 0), 1);

  const iconMap = {
    aprovado: <FaCheckCircle className="resultado-icon" aria-hidden="true" />,
    reprovado: <FaTimesCircle className="resultado-icon" aria-hidden="true" />,
    erro: <FaExclamationCircle className="resultado-icon" aria-hidden="true" />,
  };

  return (
    <motion.div
      key={isString ? resultado : resultado.id}
      id="resultado"
      role="status"
      aria-live="polite"
      className={`resultado-card resultado-card--${tipo}`}
      initial={
        tipo === "erro"
          ? { opacity: 0, y: -8, scale: 0.96, x: 0 }
          : { opacity: 0, y: 18, scale: 0.92 }
      }
      animate={
        tipo === "erro"
          ? { opacity: 1, y: 0, scale: 1, x: [0, -7, 7, -5, 5, -2, 2, 0] }
          : { opacity: 1, y: 0, scale: 1 }
      }
      exit={{ opacity: 0, y: 12, scale: 0.95 }}
      transition={
        tipo === "erro"
          ? { duration: 0.4 }
          : { type: "spring", stiffness: 220, damping: 18, mass: 0.85 }
      }
      layout
    >
      {tipo === "aprovado" && (
        <div className="resultado-sparkles" aria-hidden="true">
          {sparkles.map((s, idx) => (
            <motion.span
              key={idx}
              className="sparkle-dot"
              style={{ width: s.size, height: s.size }}
              initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                x: s.x,
                y: s.y,
                scale: [0, 1.3, 0.4],
              }}
              transition={{
                duration: 0.85,
                delay: s.delay,
                ease: "easeOut",
              }}
            />
          ))}
        </div>
      )}

      {tipo === "erro" ? (
        <div className="resultado-erro-row">
          <motion.span
            className="resultado-icon-wrap"
            initial={{ rotate: -20, scale: 0.5 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 320, damping: 16 }}
          >
            {iconMap.erro}
          </motion.span>
          <span>{isString ? resultado : resultado.mensagem}</span>
        </div>
      ) : (
        <div className="resultado-content">
          <div className="resultado-header">
            <motion.span
              className="resultado-icon-wrap"
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 340,
                damping: 15,
                delay: 0.08,
              }}
            >
              {iconMap[tipo]}
            </motion.span>

            <div className="resultado-textos">
              <span className="resultado-label">Média Final</span>
              <div className="resultado-valor-row">
                <strong className="resultado-numero">
                  <AnimatedNumber target={numericMedia} />
                </strong>
                <motion.span
                  className="resultado-badge"
                  initial={{ opacity: 0, scale: 0.8, x: -6 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 18,
                    delay: 0.25,
                  }}
                >
                  {resultado.situacao}
                </motion.span>
              </div>
            </div>
          </div>

          <div className="resultado-gauge-wrap" aria-hidden="true">
            <div className="resultado-gauge-track">
              <motion.div
                className="resultado-gauge-fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: progress }}
                transition={{
                  type: "spring",
                  stiffness: 110,
                  damping: 18,
                  delay: 0.12,
                }}
              />
              <span
                className="resultado-gauge-threshold"
                title="Média mínima: 4.75"
              />
            </div>
            <div className="resultado-gauge-labels">
              <span>0</span>
              <span>Mín. 4.75</span>
              <span>10</span>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default ResultadoFinal;