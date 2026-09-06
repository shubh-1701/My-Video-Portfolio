
const Footer = () => {
  return (
    <footer className="bg-[#111111] text-[#d4d4d4] py-16 px-6 md:px-12 w-full font-mono text-[10px] md:text-xs tracking-widest flex flex-col justify-between min-h-[50vh]">
      
      {/* Top Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 w-full font-medium">
        <div className="flex flex-col gap-1">
          <p>Full-Stack Web Development</p>
          <p>Data Structures & Algorithms</p>
          <p>Interactive Applications</p>
        </div>
        
        <div className="flex flex-col gap-1 md:items-center">
          <p>Based in Indore, MP</p>
          <a href="#work" className="underline hover:text-white transition-colors mt-1 underline-offset-4 decoration-1">View Projects</a>
        </div>
        
        <div className="flex flex-col gap-1 md:items-end">
          <a href="https://github.com/shubh-1701" target="_blank" rel="noreferrer" className="underline hover:text-white transition-colors underline-offset-4 decoration-1">GitHub</a>
          <a href="https://www.linkedin.com/in/shubham-kumar-688a62327/" target="_blank" rel="noreferrer" className="underline hover:text-white transition-colors underline-offset-4 decoration-1">LinkedIn</a>
          <a href="https://leetcode.com/u/Shubhamkumar17/" target="_blank" rel="noreferrer" className="underline hover:text-white transition-colors underline-offset-4 decoration-1">LeetCode</a>
        </div>
      </div>

      {/* Middle Huge Text */}
      <div className="w-full flex justify-center items-center py-20 md:py-24 overflow-hidden relative">
        <h2 className="text-[18vw] md:text-[16vw] leading-none font-sans font-bold tracking-tighter lowercase select-none text-[#f4f4f4] w-full text-center">
          SHUBHAM
        </h2>
        <div className="hidden sm:block absolute right-[25%] -bottom-4 w-48 h-48 md:w-64 md:h-64 border-[3px] border-[#ff2a2a] rounded-full blur-[1px] opacity-80 mix-blend-screen" />
      </div>

      <div className="w-full flex flex-col md:flex-row justify-between items-center gap-6 mt-12 pt-8 border-t border-gray-900 text-xs sm:text-sm text-gray-500 font-medium z-10">
        
        <p className="order-2 md:order-1 text-center md:text-left">
          &copy; {new Date().getFullYear()} Shubham Kumar Studio | Built with React
        </p>

        <div className="order-1 md:order-2 flex flex-col items-center md:items-end gap-1">
          <span className="text-white font-bold tracking-widest text-[10px] uppercase opacity-50 mb-1">Inquiries</span>
          <a href="mailto:shubhamkumar5509@gmail.com" className="underline hover:text-white transition-colors underline-offset-4 decoration-1 lowercase">shubhamkumar5509@gmail.com</a>
          <a href="tel:+919336686916" className="underline hover:text-white transition-colors underline-offset-4 decoration-1">+91 9336686916</a>
        </div>
        
        <div className="flex flex-col gap-1 md:items-end">
          <a href="#home" className="underline hover:text-white transition-colors underline-offset-4 decoration-1">Back to Top</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
