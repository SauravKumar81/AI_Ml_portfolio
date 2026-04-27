import { motion, useMotionValue, useTransform } from 'motion/react';
import { ArrowRight, Star, MoveRight, Download } from 'lucide-react';
import { personalInfo, projects, skills, certifications } from './data';
import { StackedCards, type GlassCardItem } from './components/ui/glass-cards';

import AboutSection from './components/ui/about-section';

function Navbar() {
  return (
    <nav className="absolute top-4 left-1/2 -translate-x-1/2 w-full max-w-5xl px-4 z-50">
      <div className="bg-black/60 backdrop-blur-md border border-neutral-800 rounded-full flex items-center justify-between p-2 pl-6">
        <div className="text-xl font-black tracking-tight bg-gradient-to-r from-red-500 to-red-300 bg-clip-text text-transparent">
          RAHUL K
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-300">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#about" className="hover:text-white transition-colors">About me</a>
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#works" className="hover:text-white transition-colors">Work</a>
          <a href="#certifications" className="hover:text-white transition-colors">Certifications</a>
        </div>
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-bold hover:bg-neutral-200 transition-colors shadow-lg shadow-white/10"
        >
          Contact us
        </motion.button>
      </div>
    </nav>
  );
}

function HeroImage() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-300, 300], [15, -15]);
  const rotateY = useTransform(x, [-300, 300], [-15, 15]);

  function handleMouse(event: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div 
      className="hidden md:block w-2/5 relative h-full"
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
    >
      <motion.img 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{ 
          rotateX, 
          rotateY, 
          z: 50, 
          maskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)', 
          WebkitMaskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)' 
        }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100, damping: 20 }}
        src="https://images.unsplash.com/photo-1555952517-2e8e729e0b44?auto=format&fit=crop&q=80&w=1200" 
        alt="Rahul Kumar" 
        className="w-full h-full max-h-[800px] object-cover rounded-bl-[120px] rounded-tr-[120px] cursor-pointer shadow-2xl"
        referrerPolicy="no-referrer"
      />
    </motion.div>
  );
}

function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, rotateX: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotateX: 0, 
      transition: { type: "spring", stiffness: 80, damping: 15 } 
    }
  };

  return (
    <section id="home" className="relative w-full px-4 pt-24 pb-12">
      <div className="max-w-7xl mx-auto rounded-[40px] overflow-hidden relative min-h-[75vh] flex items-center bg-gradient-to-br from-[#aa0000] via-[#dc2626] to-[#7f1d1d]">
        
        <div className="relative z-20 w-full px-8 md:px-16 lg:px-24 flex flex-col md:flex-row items-center justify-between">
          <div className="w-full md:w-3/5 pt-16 pb-16 md:py-20">
            <motion.h1 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.1] tracking-tight mb-8 text-white flex flex-col gap-2 relative z-10"
              style={{ perspective: 1000 }}
            >
              <motion.span variants={itemVariants} className="block origin-bottom">Intelligent</motion.span>
              <motion.span variants={itemVariants} className="block origin-bottom text-red-200">Models That Drive</motion.span>
              <motion.span variants={itemVariants} className="block origin-bottom">Real Results</motion.span>
            </motion.h1>
            
            <div className="flex flex-wrap items-center gap-4 relative z-10">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-black hover:bg-neutral-900 text-white px-8 py-4 rounded-full font-medium flex items-center gap-2 shadow-2xl shadow-red-950/50"
              >
                Let's Connect <ArrowRight className="w-5 h-5" />
              </motion.button>

              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-medium flex items-center gap-2 transition-all shadow-2xl"
              >
                Download Resume <Download className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
          
          <HeroImage />
        </div>
      </div>
    </section>
  );
}

function Works() {
  return (
    <section id="works" className="py-24 px-4 md:px-12 lg:px-24 max-w-7xl mx-auto">
      <div className="mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <span className="text-red-500 font-bold mb-4 block uppercase tracking-wider text-sm">Works</span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white">My Selected Projects</h2>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-red-600 hover:bg-red-500 text-white px-6 py-3 rounded-full font-bold flex items-center gap-2 transition-colors shadow-lg shadow-red-500/20"
        >
          View All Projects <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, type: "spring" }}
            key={project.id} 
            className="group cursor-pointer"
          >
            <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden bg-neutral-900 mb-6 relative">
               <motion.img 
                 whileHover={{ scale: 1.1 }}
                 transition={{ duration: 0.6 }}
                 src={project.image} 
                 alt={project.title} 
                 className="w-full h-full object-cover opacity-80 group-hover:opacity-100 mix-blend-luminosity hover:mix-blend-normal"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <motion.button 
                    whileHover={{ scale: 1.1 }}
                    className="bg-white text-black px-6 py-3 rounded-full font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                  >
                    View Project <ArrowRight className="w-4 h-4" />
                  </motion.button>
               </div>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-red-400 transition-colors">{project.title}</h3>
            <p className="text-neutral-400 text-lg leading-relaxed">{project.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}



function Services() {
  return (
    <section id="services" className="py-24 px-4 md:px-12 lg:px-24 max-w-7xl mx-auto border-t border-b border-neutral-800">
      <h2 className="text-3xl md:text-5xl font-black text-center mb-16 tracking-tight text-white">My Unique Offering Just For You</h2>
      
      <div className="flex flex-col">
        {skills.map((skill, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ x: 10, backgroundColor: 'rgba(255, 255, 255, 0.03)' }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, type: "spring", stiffness: 300, damping: 20 }}
            key={idx} 
            className="group grid grid-cols-1 md:grid-cols-12 gap-8 py-10 border-t border-neutral-800 transition-colors px-6 -mx-6 rounded-2xl cursor-pointer items-center"
          >
            <div className="md:col-span-5">
              <h3 className="text-3xl font-bold text-neutral-300 group-hover:text-red-500 transition-colors">{skill.title}</h3>
            </div>
            
            <div className="md:col-span-6">
              <p className="text-neutral-500 group-hover:text-neutral-300 transition-colors text-lg">
                {skill.description}
              </p>
            </div>
            
            <div className="md:col-span-1 flex justify-end">
              <motion.button
                whileHover={{ scale: 1.1, rotate: -45 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center transition-colors group-hover:bg-red-600 group-hover:border-red-600 shadow-xl"
              >
                <MoveRight className="w-5 h-5 text-neutral-400 group-hover:text-white" />
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const certImages = [
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=1000&auto=format&fit=crop",
];

const cardColors = [
  "rgba(153, 0, 0, 0.7)",   // Dark Red
  "rgba(37, 99, 235, 0.7)",   // Blue
  "rgba(34, 197, 94, 0.7)",   // Green
  "rgba(217, 119, 6, 0.7)",  // Orange
];

const mappedCertifications: GlassCardItem[] = certifications.map((cert, idx) => ({
  id: idx,
  title: cert.name,
  description: cert.description,
  issueDate: cert.issueDate,
  imageSrc: certImages[idx % certImages.length],
  color: cardColors[idx % cardColors.length], 
}));

function Certifications() {
  return (
    <section id="certifications" className="py-24 max-w-[100vw] relative overflow-clip">
      <div className="text-center mb-12 px-4 relative z-10">
        <span className="text-red-500 font-bold mb-4 block uppercase tracking-wider text-sm">Achievements</span>
        <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-4">Featured Certifications</h2>
        <p className="text-neutral-400 max-w-2xl mx-auto">Scroll to explore my verified credentials and achievements gathered throughout my career.</p>
      </div>
      
      <StackedCards items={mappedCertifications} />
    </section>
  );
}

function CTAAndFooter() {
  const letters = "RAHUL".split("");
  return (
    <footer className="w-full pt-12 max-w-7xl mx-auto px-4">
      {/* Modern CTA Box */}
      <div className="bg-red-600 rounded-[40px] p-12 md:p-24 relative overflow-hidden flex flex-col md:flex-row items-center justify-between shadow-2xl shadow-red-900/20">
         {/* Decorative blob */}
         <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[100px] rounded-full mix-blend-overlay pointer-events-none" />
         
         <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-6 leading-tight">
              Let's create something extraordinary together.
            </h2>
            <p className="text-red-100 text-lg md:text-xl font-medium mb-8 max-w-xl">
              Ready to transform your ideas into reality? I'm currently available for freelance work and open to new opportunities.
            </p>
         </div>

         <div className="relative z-10 shrink-0 mt-8 md:mt-0 md:ml-8">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-black text-white px-10 py-5 rounded-full font-bold inline-flex items-center gap-3 shadow-2xl text-lg hover:bg-neutral-900 transition-colors"
            >
              Start a Project <ArrowRight className="w-6 h-6" />
            </motion.button>
         </div>
      </div>
      
      <div className="mt-20 flex flex-col lg:flex-row gap-12 lg:gap-8 justify-between border-b border-neutral-800 pb-16">
        <div className="lg:w-1/5">
           <h4 className="text-red-500 font-bold uppercase tracking-wider mb-6 text-sm">Quick Links</h4>
           <ul className="space-y-4 text-sm font-medium text-neutral-400">
             <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
             <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
             <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
             <li><a href="#works" className="hover:text-white transition-colors">Work</a></li>
             <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
           </ul>
        </div>
        <div className="lg:w-1/5">
           <h4 className="text-red-500 font-bold uppercase tracking-wider mb-6 text-sm">Pages</h4>
           <ul className="space-y-4 text-sm font-medium text-neutral-400">
             <li><a href="#" className="hover:text-white transition-colors">Resume</a></li>
             <li><a href="#" className="hover:text-white transition-colors">Projects</a></li>
             <li><a href="#certifications" className="hover:text-white transition-colors">Certifications</a></li>
           </ul>
        </div>
        <div className="lg:w-1/3 pr-4">
           <h4 className="text-red-500 font-bold uppercase tracking-wider mb-6 text-sm">Contact Us</h4>
           <ul className="space-y-4 font-medium text-neutral-400">
             <li className="text-base text-white">{personalInfo.phone}</li>
             <li className="w-full">
               <a href={`mailto:${personalInfo.email}`} className="text-sm hover:text-white transition-colors break-all">
                 {personalInfo.email}
               </a>
             </li>
           </ul>
        </div>
        <div className="lg:w-1/5 pl-0 lg:pl-12">
           <h4 className="text-red-500 font-bold uppercase tracking-wider mb-6 text-sm">Socials</h4>
           <ul className="space-y-4 text-sm font-medium text-neutral-400">
             <li><a href="#" className="hover:text-white transition-colors hover:text-red-400">LinkedIn</a></li>
             <li><a href="#" className="hover:text-white transition-colors hover:text-red-400">GitHub</a></li>
             <li><a href="#" className="hover:text-white transition-colors hover:text-red-400">Twitter (X)</a></li>
           </ul>
        </div>
      </div>
      
      <div className="pt-24 pb-12 text-center overflow-hidden">
        <div className="flex justify-center items-end gap-x-1 md:gap-x-4 mb-16">
          {letters.map((letter, i) => (
            <motion.span
              key={i}
              whileHover={{ 
                y: -30, 
                color: "#dc2626",
                rotate: Math.random() * 20 - 10,
                scale: 1.15
              }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="text-[22vw] md:text-[20vw] font-black leading-none bg-gradient-to-b from-red-600 to-neutral-900 bg-clip-text text-transparent origin-bottom cursor-pointer inline-block transform"
            >
              {letter}
            </motion.span>
          ))}
        </div>
        <div className="text-neutral-500 text-sm flex flex-col md:flex-row justify-between items-center border-t border-neutral-900 pt-6">
          <p className="font-medium">© Copyright 2026 | Rahul Kumar All Rights Reserved.</p>
          <p className="flex items-center gap-1 group cursor-pointer transition-colors hover:text-white font-medium mt-4 md:mt-0">
            Powered by <span className="text-red-600 group-hover:text-red-500 font-black tracking-wide">AI Studio</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-red-500 selection:text-white text-neutral-100 bg-[#0a0a0a]">
      <Navbar />
      <Hero />
      <Works />
      <AboutSection />
      <Services />
      <Certifications />
      <CTAAndFooter />
    </div>
  );
}
