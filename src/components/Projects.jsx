import { motion } from 'framer-motion';
import { Code2, Database, BrainCircuit, ShieldAlert } from 'lucide-react';

const projects = [
  {
    title: "Bias Drift Detection System",
    year: "2026",
    tags: [
      "Python",
      "TensorFlow/Keras",
      "LightGBM",
      "XGBoost",
      "SHAP",
      "Streamlit",
      "Pandas",
      "Scikit-learn",
      "Plotly",
      "Seaborn"
    ],
    highlights: [
      "Built a temporal monitoring pipeline auditing ANN and XGBoost credit risk classification models (baseline AUC 0.723) for performance decay and fairness violations across a 5-year deployment window (2016–2020), using 1.3M+ LendingClub records and a 70-feature pipeline.",
      "Implemented a 4-test statistical hypothesis testing suite (PSI, KS, Mann-Kendall, CUSUM) run across 60 monthly windows, flagging 12/12 drift metrics as alerts and isolating significant covariate drift in 6/70 features that explained AUC degradation from 0.723 to 0.672.",
      "Conducted EEOC 4/5ths-rule fairness audits (Disparate Impact, Equal Opportunity, Predictive Equality) across 5 protected attributes over 60 months, surfacing persistent violations (loan-term DI as low as 0.20)."
    ],
    icon: <ShieldAlert className="w-8 h-8 text-primary" />,
    github: "https://github.com/ruhannpn/bias-drift-detection"
  },
  {
    title: "AegisML: Multi-Agent, LLM-Planned Governed AutoML",
    year: "2026",
    tags: [
      "Python",
      "FastAPI",
      "LangGraph",
      "Groq API (Llama 3.3 70B)",
      "SQLite",
      "XGBoost",
      "SHAP"
    ],
    highlights: [
      "Architected a 6-node LangGraph pipeline (EDA profiling → LLM planning → deterministic cleaning → ensemble training → fairness auditing → governance gate) with auto-detected classification and regression task typing and a persistent SQLite checkpointer enabling crash-recovery and human-in-the-loop interrupts mid-execution.",
      "Built a self-correcting Planner Agent that reasons over dataset statistics via Groq LLM to generate a structured JSON strategy across a 10+ model ensemble leaderboard (RandomForest, XGBoost, LogisticRegression, and others), ranking candidates by validation performance and extracting top-5 SHAP feature importances per run, with a bounded retry loop verified to revise preprocessing decisions based on injected failure context rather than repeating itself.",
      "Designed a 3-loop resilience system: automated data-quality retries, human-directed re-planning, and human-triggered model exclusion/reranking, each independently capped to guarantee termination, with a Fairness Agent enforcing Disparate Impact (≥0.80) and Demographic Parity Difference (≤0.10) thresholds and every decision persisted to an immutable audit log."
    ],
    icon: <BrainCircuit className="w-8 h-8 text-secondary" />,
    github: "https://github.com/ruhannpn/AegisML"
  },
  {
    title: "Dynamic Pricing Engine",
    year: "2025 – 2026",
    tags: [
      "Python",
      "LightGBM",
      "XGBoost",
      "Prophet",
      "Optuna",
      "SciPy",
      "Flask",
      "SQL/SQLite",
      "React",
      "Pandas",
      "NumPy",
      "Scikit-learn"
    ],
    highlights: [
      "Built a two-stage hybrid ML forecasting pipeline: per-store Prophet time-series decomposition feeding a second-stage XGBoost model blended with standalone LightGBM and XGBoost (50/25/25) to predict Walmart weekly sales, achieving ~3.8% MAPE; tuned via Optuna across 50+ trials.",
      "Engineered a price optimization engine using a constant-elasticity demand model, LightGBM quantile regression (q10/q50/q90), and SciPy-based revenue/profit maximization with configurable price floor/ceiling constraints; validated correctness across elastic, inelastic, and cost-adjusted boundary conditions.",
      "Built a SQL-backed analyst dashboard with interactive data visualization and model monitoring logging every prediction, backfilling actuals, and computing rolling MAPE to flag forecast accuracy drift per store."
    ],
    icon: <Database className="w-8 h-8 text-primary" />,
    github: "https://github.com/ruhannpn/dynamic-pricing-engine"
  }
];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="group relative flex flex-col bg-accent border border-gray-800 p-8 rounded-sm hover:border-primary/50 transition-all duration-500 overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="flex justify-between items-start mb-6">
        <div className="p-3 bg-background border border-gray-800 rounded-sm">
          {project.icon}
        </div>
        <span className="text-gray-600 font-mono text-sm tracking-widest">{project.year}</span>
      </div>

      <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{project.title}</h3>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.map(tag => (
          <span key={tag} className="text-[10px] font-mono uppercase bg-background border border-gray-800 px-2 py-1 text-gray-400 group-hover:text-secondary group-hover:border-secondary/30 transition-colors">
            {tag}
          </span>
        ))}
      </div>

      <ul className="space-y-3 mb-8">
        {project.highlights.map((highlight, idx) => (
          <li key={idx} className="text-gray-400 text-sm flex items-start gap-2 leading-relaxed">
            <span className="text-primary mt-1">●</span>
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <div className="flex gap-4 mt-auto pt-4 border-t border-gray-900">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-xs font-mono text-gray-500 hover:text-primary transition-colors"
        >
          <Code2 className="w-4 h-4" /> SOURCE CODE
        </a>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-20">
        <h2 className="text-4xl font-bold tracking-tight">FEATURED <span className="text-primary">PROJECTS</span></h2>
        <div className="h-px flex-1 bg-gradient-to-r from-primary/50 to-transparent" />
        <Code2 className="text-primary w-8 h-8" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
