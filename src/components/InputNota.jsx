
import { useState } from "react";
import { motion } from "framer-motion";

const itemVariants = {
  hidden: { opacity: 0, y: 14, scale: 0.96 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
      delay: index * 0.06,
    },
  }),
  exit: {
    opacity: 0,
    y: -10,
    scale: 0.96,
    transition: { duration: 0.18 },
  },
};

function InputNota({ id, label, value, onChange, peso, index = 0, hasError = false, isDark = false }) {
  const [isFocused, setIsFocused] = useState(false);

  const numericValue = value === "" ? null : Number(value);
  const isValidGrade =
    numericValue !== null && !Number.isNaN(numericValue) && numericValue >= 0 && numericValue <= 10;
  const isOutOfRange =
    numericValue !== null && !Number.isNaN(numericValue) && (numericValue < 0 || numericValue > 10);

  const progress = isValidGrade ? Math.min(Math.max(numericValue / 10, 0), 1) : 0;

  let barColor = isDark ? "#3b82f6" : "#007bff";
  if (isOutOfRange || hasError) {
    barColor = isDark ? "#f87171" : "#dc2626";
  } else if (isValidGrade) {
    barColor = numericValue >= 4.75 ? (isDark ? "#4ade80" : "#16a34a") : (isDark ? "#fbbf24" : "#d97706");
  }

  return (
    <motion.div
      className={`input-group ${hasError || isOutOfRange ? "input-group--error" : ""}`}
      variants={itemVariants}
      custom={index}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      layout
    >
      <div className="input-label-row">
        <motion.label
          htmlFor={id}
          animate={{
            color: hasError || isOutOfRange
              ? (isDark ? "#f87171" : "#dc2626")
              : isFocused
              ? (isDark ? "#60a5fa" : "#007bff")
              : (isDark ? "#f1f5f9" : "#1a1a1a"),
            x: isFocused ? 2 : 0,
          }}
          transition={{ duration: 0.18 }}
        >
          {label}
        </motion.label>

        {peso && (
          <motion.span
            className="peso-badge"
            animate={{
              scale: isFocused ? 1.08 : 1,
              backgroundColor: isFocused
                ? (isDark ? "rgba(59, 130, 246, 0.22)" : "rgba(0, 123, 255, 0.12)")
                : (isDark ? "#1e293b" : "#f0f4fa"),
              color: isFocused
                ? (isDark ? "#93c5fd" : "#0056b3")
                : (isDark ? "#94a3b8" : "#5f6672"),
            }}
            transition={{ type: "spring", stiffness: 350, damping: 22 }}
          >
            {peso}
          </motion.span>
        )}
      </div>

      <motion.div
        className="input-wrapper"
        animate={
          hasError
            ? { x: [0, -6, 6, -4, 4, 0] }
            : { x: 0 }
        }
        transition={{ duration: 0.35 }}
      >
        <input
          type="number"
          inputMode="decimal"
          id={id}
          step="0.1"
          min="0"
          max="10"
          required
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={`Nota da ${label}`}
          aria-invalid={hasError || isOutOfRange ? "true" : undefined}
        />

        <div className="input-meter-track" aria-hidden="true">
          <motion.div
            className="input-meter-fill"
            initial={false}
            animate={{
              scaleX: isOutOfRange || hasError ? 1 : progress,
              backgroundColor: barColor,
              opacity: value === "" && !hasError ? 0 : 1,
            }}
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default InputNota;