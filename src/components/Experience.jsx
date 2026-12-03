import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    company: "E16 AI XR Technologies Pvt Ltd",
    role: "AI Engineer Intern",
    period: "May 2026 – July 2026",
    location: "Chennai, India",
    tags: [
      "FastAPI",
      "Retell AI WebSocket",
      "Google Cloud Run",
      "Gemini Embeddings",
      "ChromaDB",
      "Groq LLaMA-3.1-8B-Instant",
      "Docker"
    ],
    highlights: [
      "Built and deployed a production outbound sales voice agent (FastAPI, Retell AI WebSocket, Google Cloud Run) with an 8-state conversation state machine and a two-layer intent classifier: deterministic regex for common intents plus a Gemini embedding cosine-similarity fallback with pre-computed, disk-cached intent vectors for ambiguous ones, skipping semantic calls on short replies to cut latency and cost.",
      "Designed a three-tier low-latency response routing system for the LLM pipeline (canned templates <50ms, ChromaDB RAG-grounded answers ~500ms, full Groq LLaMA-3.1-8B-Instant generation for complex turns), achieving sub-2-second end-to-end inference latency to sustain natural conversational flow on live calls.",
      "Containerized the voice agent with a custom Dockerfile ordering layers to leverage Docker's build cache (dependencies before source) and bundled the vector store into the image at build time to eliminate cold-start latency on Cloud Run."
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-20">
        <h2 className="text-4xl font-bold tracking-tight">WORK <span className="text-primary">EXPERIENCE</span></h2>
        <div className="h-px flex-1 bg-gradient-to-r from-primary/50 to-transparent" />
        <Briefcase className="text-primary w-8 h-8" />
      </div>

      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <motion.div
            key={`${exp.company}-${exp.role}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="group relative bg-accent border border-gray-800 p-8 md:p-10 rounded-sm hover:border-primary/50 transition-all duration-500 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">
                  {exp.role}
                </h3>
                <p className="text-primary font-mono text-base mt-1">{exp.company}</p>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col md:items-end gap-2 text-xs font-mono text-gray-400">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-secondary" />
                  {exp.period}
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  {exp.location}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {exp.tags.map(tag => (
                <span
                  key={tag}
                  className="text-[10px] font-mono uppercase bg-background border border-gray-800 px-2 py-1 text-gray-400 group-hover:text-secondary group-hover:border-secondary/30 transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>

            <ul className="space-y-3">
              {exp.highlights.map((highlight, idx) => (
                <li key={idx} className="text-gray-400 text-sm flex items-start gap-2 leading-relaxed">
                  <span className="text-primary mt-1">●</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
