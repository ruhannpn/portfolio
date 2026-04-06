import { motion } from 'framer-motion';
import { ExternalLink, Code2, Database, BrainCircuit, Cpu } from 'lucide-react';

const projects = [
  {
    title: "Medical RAG Assistant",
    year: "2026",
    tags: ["Python", "Streamlit", "Groq API", "Llama 3.3", "RAG"],
    highlights: [
      "Hybrid RAG system (60% vector + 40% BM25)",
      "Regex intent classifier & PDF upload UI",
      "Per-answer confidence scoring"
    ],
    icon: <BrainCircuit className="w-8 h-8 text-primary" />,
    github: "https://github.com/ruhannpn/medical_rag"
  },
  {
    title: "Dynamic Pricing Engine",
    year: "2025",
    tags: ["Python", "LightGBM", "XGBoost", "Ensembling", "Optuna"],
    highlights: [
      "Ensemble forecasting pipeline combining LightGBM and XGBoost via weighted averaging (α=0.5, β=0.5) for Walmart sales prediction",
      "LightGBM optimized via Optuna (50+ trials) over learning rate, num_leaves, and subsampling with time-based validation",
      "XGBoost configured with reg:squarederror, early stopping, and tuned depth (6–12); identified Store/Week as top predictors",
      "Enforced physical accuracy via zero-clipping and formatted output for downstream BI tool compatibility",
      "Full-stack integration featuring temporal feature engineering, a Flask REST API, and a React visualization frontend"
    ],
    icon: <Database className="w-8 h-8 text-secondary" />,
    github: "https://github.com/ruhannpn/dynamic-pricing-engine"
  },
  {
    title: "Bias Drift Detection",
    year: "2026",
    tags: ["TensorFlow", "SHAP", "LightGBM", "Fairness"],
    highlights: [
      "Comprehensive framework for monitoring and mitigating bias/drift using LendingClub dataset (887K+ records)",
      "SHAP-based explainability (TreeExplainer/KernelExplainer) to identify interest rate and DTI as dominant risk predictors",
      "Performed fairness audits; discovered ANN Disparate Impact violation (DI=0.73) while XGBoost remained compliant (DI=0.96)",
      "Designed three post-hoc mitigation strategies; improved ANN fairness to DI=0.97 without retraining while preserving accuracy"
    ],
    icon: <Cpu className="w-8 h-8 text-primary" />,
    github: "https://github.com/ruhannpn/bias-drift-detection"
  }
];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="group relative bg-accent border border-gray-800 p-8 rounded-sm hover:border-primary/50 transition-all duration-500 overflow-hidden"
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
          <li key={idx} className="text-gray-400 text-sm flex items-start gap-2">
             <span className="text-primary mt-1">●</span>
             {highlight}
          </li>
        ))}
      </ul>
      
      <div className="flex gap-4 mt-auto pt-4 border-t border-gray-900">
        <a 
          href={project.github} 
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
