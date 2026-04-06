import { motion } from 'framer-motion';
import { Terminal, Database, ShieldCheck, Layers, Settings } from 'lucide-react';

const skillCategories = [
  {
    title: "Languages",
    icon: <Terminal className="text-primary" />,
    skills: ["Python", "C++", "Java", "R", "SQL"]
  },
  {
    title: "ML & Data Science",
    icon: <ShieldCheck className="text-secondary" />,
    skills: ["Scikit-learn", "TensorFlow", "PyTorch", "LightGBM", "XGBoost", "SHAP", "NumPy", "Pandas"]
  },
  {
    title: "Tools & Frameworks",
    icon: <Settings className="text-primary" />,
    skills: ["Git/GitHub", "Flask", "Streamlit", "Groq API", "REST APIs", "Jupyter", "Excel"]
  },
  {
    title: "Core CS",
    icon: <Layers className="text-secondary" />,
    skills: ["DSA", "OOP", "DBMS", "Software Engineering"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col items-center mb-20 text-center">
        <h2 className="text-4xl font-bold mb-4">TECHNICAL <span className="text-primary">ARSENAL</span></h2>
        <p className="text-gray-500 font-mono text-sm tracking-widest max-w-lg uppercase">
          Categorized expertise across the ML lifecycle and core computer science
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillCategories.map((category, idx) => (
          <motion.div 
            key={category.title}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="p-6 bg-accent/20 border border-gray-900 rounded-sm hover:border-primary/30 transition-all duration-300 group"
          >
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-900">
               {category.icon}
               <h3 className="font-bold text-lg">{category.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {category.skills.map(skill => (
                <span key={skill} className="text-xs font-mono text-gray-500 px-2 py-1 bg-background border border-gray-800 rounded-sm group-hover:text-primary transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
