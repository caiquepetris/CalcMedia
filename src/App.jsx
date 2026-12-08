import { useEffect, useState } from "react";
import "./App.css";
import { AnimatePresence, motion } from "framer-motion";
import { FaCalculator, FaInfoCircle, FaMoon, FaSun, FaUndo } from "react-icons/fa";
import InputNota from "./components/InputNota";
import ResultadoFinal from "./components/ResultadoFinal";
import { calcularMedia } from "./utils/calcularMedia";

const getInitialTheme = () => {
  if (typeof window === "undefined") return "light";
  const saved = window.localStorage.getItem("theme");
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const TIPOS_CALCULO = [
  { value: "semPI", label: "Sem Prova Integrada", shortLabel: "Sem PI" },
  { value: "comPI", label: "Com Prova Integrada", shortLabel: "Com PI" },
  { value: "PF", label: "Prova Final", shortLabel: "Prova Final" },
];

const INITIAL_NOTAS = {
  p1: "",
  p2: "",
  atividade: "",
  provaIntegrada: "",
  ProvaFinal: "",
  MediaFinal: "",
};

const piAnim = {
  initial: { opacity: 0, height: 0, y: -8 },
  animate: {
    opacity: 1,
    height: "auto",
    y: 0,
    transition: {
      height: { type: "spring", stiffness: 220, damping: 24 },
      opacity: { duration: 0.25, delay: 0.05 },
      y: { type: "spring", stiffness: 220, damping: 22 },
    },
  },
  exit: {
    opacity: 0,
    height: 0,
    y: -8,
    transition: {
      height: { duration: 0.25, ease: "easeInOut" },
      opacity: { duration: 0.15 },
    },
  },
};

const modeSectionAnim = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 240, damping: 24 },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.18, ease: "easeIn" },
  },
};

function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [tipoCalculo, setTipoCalculo] = useState("semPI");
  const [notas, setNotas] = useState(INITIAL_NOTAS);
  const [resultado, setResultado] = useState(null);
  const [errorFields, setErrorFields] = useState([]);

  const isDark = theme === "dark";

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const setNota = (campo) => (e) => {
    setNotas((n) => ({ ...n, [campo]: e.target.value }));
    setErrorFields((prev) => prev.filter((f) => f !== campo));
  };

  const handleTrocarTipo = (novoTipo) => {
    setTipoCalculo(novoTipo);
    setErrorFields([]);
    setResultado(null);
  };

  const handleLimpar = () => {
    setNotas(INITIAL_NOTAS);
    setErrorFields([]);
    setResultado(null);
  };

  const hasAnyValue =
    Object.values(notas).some((v) => v !== "") || resultado !== null;

  const handleCalcular = (e) => {
    if (e) e.preventDefault();

    const activeKeys =
      tipoCalculo === "comPI"
        ? ["p1", "p2", "atividade", "provaIntegrada"]
        : tipoCalculo === "PF"
        ? ["MediaFinal", "ProvaFinal"]
        : ["p1", "p2", "atividade"];

    const emptyKeys = activeKeys.filter((k) => notas[k] === "");
    if (emptyKeys.length > 0) {
      setErrorFields(emptyKeys);
      return setResultado({
        id: Date.now(),
        tipo: "erro",
        mensagem: "Preencha todos os campos para calcular a média.",
      });
    }

    const outOfRangeKeys = activeKeys.filter(
      (k) => Number.isNaN(Number(notas[k])) || Number(notas[k]) < 0 || Number(notas[k]) > 10
    );
    if (outOfRangeKeys.length > 0) {
      setErrorFields(outOfRangeKeys);
      return setResultado({
        id: Date.now(),
        tipo: "erro",
        mensagem: "As notas devem estar entre 0 e 10.",
      });
    }

    setErrorFields([]);

    const { media, situacao } = calcularMedia({
      ...notas,
      comPI: tipoCalculo === "comPI",
      tipoPF: tipoCalculo === "PF",
    });

    setResultado({
      id: Date.now(),
      tipo: Number(media) >= 4.75 ? "aprovado" : "reprovado",
      media,
      situacao,
    });
  };

  return (
    <>
      {/* Fundo animado sutil */}
      <div className="ambient-bg" aria-hidden="true">
        <motion.div
          className="ambient-orb ambient-orb--1"
          animate={{
            x: [0, 45, -25, 0],
            y: [0, -35, 30, 0],
            scale: [1, 1.12, 0.94, 1],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="ambient-orb ambient-orb--2"
          animate={{
            x: [0, -50, 35, 0],
            y: [0, 40, -25, 0],
            scale: [1, 0.92, 1.1, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <motion.main
        className="calculadora-container"
        aria-label="Calculadora de Média Final"
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 180, damping: 20 }}
        layout
      >
        <div className="card-top-bar">
          <motion.button
            type="button"
            role="switch"
            aria-checked={isDark}
            className={`theme-switch ${isDark ? "is-dark" : ""}`}
            onClick={toggleTheme}
            aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
            title={isDark ? "Modo claro" : "Modo escuro"}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 450, damping: 25 }}
          >
            <span className="theme-switch-bg-icons" aria-hidden="true">
              <FaSun className="theme-bg-sun" />
              <FaMoon className="theme-bg-moon" />
            </span>

            <motion.span
              className="theme-switch-thumb"
              layout
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  className="theme-thumb-icon"
                  initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  {isDark ? (
                    <FaMoon aria-hidden="true" />
                  ) : (
                    <FaSun aria-hidden="true" />
                  )}
                </motion.span>
              </AnimatePresence>
            </motion.span>
          </motion.button>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.08 }}
        >
          Calcule sua{" "}
          <span className="title-highlight">
            <strong>Média Final</strong>
            <motion.span
              className="title-underline"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                type: "spring",
                stiffness: 180,
                damping: 20,
                delay: 0.3,
              }}
            />
          </span>
        </motion.h1>

        <section className="select-container">
          <span id="tipoCalculoLabel" className="section-label">
            Tipo de cálculo:
          </span>
          <div
            className="segmented-control"
            role="radiogroup"
            aria-labelledby="tipoCalculoLabel"
          >
            {TIPOS_CALCULO.map((opt) => {
              const active = tipoCalculo === opt.value;
              return (
                <motion.button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  className={`segmented-option ${active ? "is-active" : ""}`}
                  onClick={() => handleTrocarTipo(opt.value)}
                  whileHover={{ scale: active ? 1 : 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  {active && (
                    <motion.span
                      layoutId="tipoCalculoPill"
                      className="segmented-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="segmented-text-full">{opt.label}</span>
                  <span className="segmented-text-short">{opt.shortLabel}</span>
                </motion.button>
              );
            })}
          </div>
        </section>

        <form onSubmit={handleCalcular} noValidate>
          <AnimatePresence mode="wait">
            {tipoCalculo !== "PF" ? (
              <motion.div key="regular-mode" {...modeSectionAnim} layout>
                <section className="notas-row">
                  <InputNota
                    id="p1"
                    label="P1"
                    peso="40%"
                    index={0}
                    value={notas.p1}
                    onChange={setNota("p1")}
                    hasError={errorFields.includes("p1")}
                    isDark={isDark}
                  />
                  <InputNota
                    id="p2"
                    label="P2"
                    peso="40%"
                    index={1}
                    value={notas.p2}
                    onChange={setNota("p2")}
                    hasError={errorFields.includes("p2")}
                    isDark={isDark}
                  />
                  <InputNota
                    id="atividade"
                    label="Atividade"
                    peso={tipoCalculo === "comPI" ? "10%" : "20%"}
                    index={2}
                    value={notas.atividade}
                    onChange={setNota("atividade")}
                    hasError={errorFields.includes("atividade")}
                    isDark={isDark}
                  />
                </section>

                <AnimatePresence initial={false}>
                  {tipoCalculo === "comPI" && (
                    <motion.section
                      key="pi-section"
                      className="pi-container"
                      {...piAnim}
                      style={{ overflow: "hidden" }}
                    >
                      <InputNota
                        id="provaIntegrada"
                        label="Prova Integrada"
                        peso="10%"
                        index={0}
                        value={notas.provaIntegrada}
                        onChange={setNota("provaIntegrada")}
                        hasError={errorFields.includes("provaIntegrada")}
                        isDark={isDark}
                      />
                      <motion.p
                        className="info-text"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.12 }}
                      >
                        <FaInfoCircle aria-hidden="true" />
                        <span>
                          Com Prova Integrada, a nota de atividade será 50%
                          atividade + 50% prova integrada.
                        </span>
                      </motion.p>
                    </motion.section>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.section
                key="pf-mode"
                className="pf-container"
                {...modeSectionAnim}
                layout
              >
                <div className="notas-row">
                  <InputNota
                    id="MediaFinal"
                    label="Média Final"
                    peso="50%"
                    index={0}
                    value={notas.MediaFinal}
                    onChange={setNota("MediaFinal")}
                    hasError={errorFields.includes("MediaFinal")}
                    isDark={isDark}
                  />
                  <InputNota
                    id="ProvaFinal"
                    label="Prova Final"
                    peso="50%"
                    index={1}
                    value={notas.ProvaFinal}
                    onChange={setNota("ProvaFinal")}
                    hasError={errorFields.includes("ProvaFinal")}
                    isDark={isDark}
                  />
                </div>
              </motion.section>
            )}
          </AnimatePresence>

          <motion.div className="actions-row" layout>
            <motion.button
              type="submit"
              className="btn-calcular"
              whileHover={{
                scale: 1.02,
                y: -2,
                boxShadow: "0 12px 24px -8px rgba(0, 123, 255, 0.45)",
              }}
              whileTap={{ scale: 0.97, y: 1 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
            >
              <motion.span
                className="btn-shine"
                aria-hidden="true"
                initial={{ x: "-120%" }}
                animate={{ x: ["-120%", "220%"] }}
                transition={{
                  repeat: Infinity,
                  repeatDelay: 3.5,
                  duration: 1.1,
                  ease: "easeInOut",
                }}
              />
              <FaCalculator aria-hidden="true" />
              <span>Calcule a Média Final</span>
            </motion.button>

            <AnimatePresence>
              {hasAnyValue && (
                <motion.button
                  type="button"
                  className="btn-limpar"
                  onClick={handleLimpar}
                  aria-label="Limpar notas"
                  title="Limpar notas"
                  initial={{ opacity: 0, scale: 0.7, width: 0 }}
                  animate={{ opacity: 1, scale: 1, width: "auto" }}
                  exit={{ opacity: 0, scale: 0.7, width: 0 }}
                  whileHover={{ scale: 1.05, rotate: -12 }}
                  whileTap={{ scale: 0.92, rotate: -90 }}
                  transition={{ type: "spring", stiffness: 340, damping: 22 }}
                >
                  <FaUndo aria-hidden="true" />
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        </form>

        {/* Resultado */}
        <AnimatePresence mode="wait">
          {resultado && (
            <ResultadoFinal
              key={typeof resultado === "string" ? resultado : resultado.id}
              resultado={resultado}
            />
          )}
        </AnimatePresence>
      </motion.main>
    </>
  );
}

export default App;