import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      title: 'Kribbin',
      status: 'Featured',
      tech: ['Next.js 15', 'TypeScript', 'Supabase', 'Cloudflare', 'Tailwind CSS'],
      description: 'Zero-brokerage flat & flatmate matching platform for students and young professionals in India. Features verified LinkedIn/Google/email auth, GPS/same-city nearby discovery, weighted lifestyle compatibility scoring, co-hunting squads, 7-day auto-expiring listings, and real-time chat.',
      liveLink: 'https://kribbin.vercel.app',
      link: 'https://github.com/shubh-1701/kribbin',
    },
    {
      title: 'DynaSignal AI',
      tech: ['React', 'JavaScript', 'Python', 'Computer Vision', 'Tailwind CSS'],
      description: 'Real-time smart traffic signal control system and simulation engine using computer vision (OpenCV/YOLO logic) for live vehicle density tracking, proportional green-light allocation, anti-starvation scheduling, and emergency vehicle green-corridor preemption.',
      liveLink: 'https://dynasignal-ai.vercel.app',
      link: 'https://github.com/shubh-1701/DynaSignal-AI',
    },
    {
      title: 'AlgoVision 2.0',
      tech: ['JavaScript', 'DSA', 'Analytics'],
      description: 'Unified analytics platform integrating core Data Structures & Algorithms to solve real-world optimization challenges across logistics, e-commerce, and fintech sectors.',
      liveLink: 'https://algo-vision-20.vercel.app',
      link: 'https://github.com/shubh-1701/Algo-vision-2.0',
    },
    {
      title: 'EduBridge AI',
      tech: ['Next.js', 'TypeScript', 'Firebase', 'CSS'],
      description: 'Built a hyper-personalized, voice-enabled AI tutor that generates dynamic, adaptive study roadmaps for students. Designed interactive 3D flashcards and a context-aware curriculum engine that automatically adjusts to a student\'s cognitive level and language.',
      liveLink: 'https://edubridge-ai-psi.vercel.app',
      link: 'https://github.com/shubh-1701/Edubridge-AI',
    },
    {
      title: 'Neon Arena',
      tech: ['JavaScript', 'HTML', 'CSS'],
      description: 'Developed a web-based "Arena Survival" game where players fend off endless enemy hordes, collect experience, and unlock an evolving arsenal of glowing weapons. Implemented real-time game mechanics and rendering entirely in vanilla JavaScript.',
      liveLink: 'https://neonarena-lime.vercel.app/',
      link: 'https://github.com/shubh-1701/Neon-Arena',
    }
  ];

  return (
    <section id="projects" className="bg-[#f4f4f4] w-full py-24 md:py-32 px-6 md:px-12 relative border-t border-gray-200">
      <div className="max-w-6xl mx-auto">
        <div data-aos="fade-up" className="mb-16">
          <div className="inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-6 shadow-sm bg-white">
            My Portfolio
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-4 tracking-tight">Featured Projects</h2>
          <p className="text-gray-500 font-medium max-w-2xl text-lg">
            A selection of my recent work in full-stack platforms, computer vision, AI, and interactive applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className={`bg-white rounded-3xl p-8 border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full relative overflow-hidden group ${
                index === 0 ? 'md:col-span-2' : ''
              }`}
            >
              {/* Top Accent */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-red-500 to-red-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              
              <div className="flex justify-between items-start mb-6 gap-2">
                <h3 className="text-2xl font-black text-gray-900 leading-tight">{project.title}</h3>
                {project.status && (
                  <span className="text-[9px] font-bold tracking-widest uppercase text-red-600 bg-red-50 px-2.5 py-1 rounded-full border border-red-100 whitespace-nowrap">
                    {project.status}
                  </span>
                )}
              </div>
              
              <p className="text-sm text-gray-500 leading-relaxed font-medium mb-8 flex-grow">
                {project.description}
              </p>
              
              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-xs font-semibold text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
                
                <div className="flex flex-wrap items-center gap-5">
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold bg-gray-900 text-white hover:bg-red-600 px-4 py-2 rounded-full transition-colors"
                    >
                      Live Demo
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                  <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-red-600 transition-colors">
                    View Source 
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
