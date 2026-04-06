import { motion } from 'framer-motion';
import { Mail, Code2, Link, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6 bg-accent/10 border-t border-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl font-bold mb-8 italic">LET'S <span className="text-primary">BUILD</span> SOMETHING.</h2>
            <p className="text-gray-400 mb-12 text-lg">
              Currently looking for internship opportunities and research collaborations 
              in the ML space. If you're interested in my work, feel free to reach out.
            </p>
            
            <div className="space-y-6">
               <a href="mailto:ruhann0729@gmail.com" className="flex items-center gap-4 text-gray-400 hover:text-primary transition-colors group">
                  <div className="p-3 bg-accent rounded-full group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6" />
                  </div>
                  <span className="font-mono">ruhann0729@gmail.com</span>
               </a>
               <a href="https://github.com/ruhannpn" className="flex items-center gap-4 text-gray-400 hover:text-primary transition-colors group">
                  <div className="p-3 bg-accent rounded-full group-hover:scale-110 transition-transform">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <span className="font-mono">github.com/ruhannpn</span>
               </a>
               <a href="https://www.linkedin.com/in/ruhann-pn/" className="flex items-center gap-4 text-gray-400 hover:text-primary transition-colors group">
                  <div className="p-3 bg-accent rounded-full group-hover:scale-110 transition-transform">
                    <Link className="w-6 h-6" />
                  </div>
                  <span className="font-mono">linkedin.com/in/ruhann-pn</span>
               </a>
            </div>
          </div>

          <div className="bg-accent/40 p-8 border border-gray-800 rounded-sm">
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono text-gray-500 mb-2 uppercase">Your Name</label>
                  <input type="text" className="w-full bg-background border border-gray-800 p-3 text-white focus:border-primary outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-mono text-gray-500 mb-2 uppercase">Email Address</label>
                  <input type="email" className="w-full bg-background border border-gray-800 p-3 text-white focus:border-primary outline-none transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-500 mb-2 uppercase">Subject</label>
                <input type="text" className="w-full bg-background border border-gray-800 p-3 text-white focus:border-primary outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-500 mb-2 uppercase">Message</label>
                <textarea rows="4" className="w-full bg-background border border-gray-800 p-3 text-white focus:border-primary outline-none transition-colors"></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full bg-primary text-background font-bold py-4 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 group shadow-[0_0_15px_rgba(0,245,255,0.2)]"
              >
                DISPATCH MESSAGE <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-32 pt-8 border-t border-gray-900 flex justify-between items-center text-xs font-mono text-gray-600">
           <p>© 2026 RUHANN P.N</p>
           <p>SYSTEM STATUS: <span className="text-secondary animate-pulse">OPTIMIZED</span></p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
