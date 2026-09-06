import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      title: 'EduBridge AI',
      tech: ['Next.js', 'Firebase', 'JavaScript', 'CSS'],
      description: 'Built a hyper-personalized, voice-enabled AI tutor that generates dynamic, adaptive study roadmaps for students. Designed interactive 3D flashcards and a context-aware curriculum engine that automatically adjusts to a student\'s cognitive level and language.',
      link: 'https://github.com/shubh-1701/Edubridge-AI',
    },
    {
      title: 'Neon Arena',
      tech: ['JavaScript', 'HTML', 'CSS'],
      description: 'Developed a web-based "Arena Survival" game where players fend off endless enemy hordes, collect experience, and unlock an evolving arsenal of weapons. Implemented real-time game mechanics and rendering entirely in vanilla JavaScript.',
      link: 'https://github.com/shubh-1701/Neon-Arena',
    },
    {
      title: 'AlgoVision',
      tech: ['JavaScript', 'DSA'],
      description: 'Building a unified analytics platform that applies core Data Structures & Algorithms to solve real-world optimization problems across logistics, e-commerce, and fintech sectors.',
      status: 'In Progress',
      link: 'https://github.com/shubh-1701',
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
            A selection of my recent work in web development, AI, and interactive applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full relative overflow-hidden group"
            >
              {/* Top Accent */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-red-500 to-red-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              
              <div className="flex justify-between items-start mb-6 gap-2">
                <h3 className="text-2xl font-black text-gray-900 leading-tight">{project.title}</h3>
                {project.status && (
                  <span className="text-[9px] font-bold tracking-widest uppercase text-red-600 bg-red-50 px-2 py-1 rounded-full border border-red-100 whitespace-nowrap">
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
                
                <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-red-600 transition-colors">
                  View Source 
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
