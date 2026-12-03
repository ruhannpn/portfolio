import { motion } from 'framer-motion';
import { GraduationCap, Award, MapPin } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-32 px-6 bg-accent/30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-4xl font-bold tracking-tight">ABOUT <span className="text-primary">ME</span></h2>
            <div className="h-px w-20 bg-primary/50" />
          </div>
          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            I'm a B.Tech Computer Science student specializing in Data Science at VIT Chennai. 
            Passionate about building robust ML systems that solve real-world problems. 
            My work focuses on hybrid RAG architectures, bias mitigation in deep learning, 
            and scalable predictive modeling.
          </p>
          <div className="space-y-4">
             <div className="flex items-center gap-3 text-gray-500 font-mono text-sm">
                <MapPin className="text-primary w-4 h-4" />
                <span>Chennai, India / Vellore Institute of Technology</span>
             </div>
             <div className="flex items-center gap-3 text-gray-500 font-mono text-sm">
                <Award className="text-secondary w-4 h-4" />
                <span>ML Foundations Certified by Google & SmartBridge</span>
             </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <h3 className="text-xl font-mono text-primary mb-6 tracking-widest uppercase">Education</h3>
          
          <div className="relative pl-8 border-l border-gray-800 space-y-12">
            <div>
              <GraduationCap className="absolute -left-[18px] top-0 bg-background p-1 border border-gray-800 text-primary w-8 h-8 rounded-full" />
              <div className="mb-2">
                <h4 className="text-xl font-bold">B.Tech in CSE (Data Science)</h4>
                <p className="text-primary font-mono text-sm">VIT Chennai, 2023–2027</p>
              </div>
              <p className="text-gray-500 text-sm">Current CGPA: 8.10 / 10.0</p>
            </div>

            <div>
               <div className="absolute -left-[6px] top-32 w-3 h-3 bg-gray-800 rounded-full" />
               <div className="mb-1">
                <h4 className="text-lg font-bold">Class XII</h4>
                <p className="text-secondary font-mono text-sm">Grade: 93%</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
