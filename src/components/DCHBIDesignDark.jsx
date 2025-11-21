import React, { useState } from 'react';
import { Menu, X, ArrowRight, Send, ChevronLeft, ChevronRight, ArrowUpRight, Terminal, Database, Cpu } from 'lucide-react';

// --- Dark Theme Service Card Component ---
const ServiceCardDark = ({ index, isActive, onClick, icon: Icon, title }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`relative rounded-lg transition-all duration-500 ease-out overflow-hidden cursor-pointer border
        ${isActive
          ? 'bg-gradient-to-br from-violet-600/20 to-violet-900/20 border-violet-500/50 md:scale-105 z-10 h-[420px]'
          : 'bg-slate-900/50 border-slate-800/50 h-[380px] hover:border-slate-700/70 hover:-translate-y-1'
        }
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <div className="relative h-full w-full p-6 flex flex-col">
        {/* Top Content */}
        <div className={`transition-all duration-300 z-20 ${isActive ? 'text-white' : 'text-slate-300'}`}>
           {/* Icon Container */}
           <div className={`
              transition-all duration-500 ease-in-out flex items-center justify-center rounded-md mb-5
              ${isActive
                  ? 'w-12 h-12 bg-violet-500/20 border border-violet-500/30 text-violet-400'
                  : 'w-12 h-12 bg-slate-800/50 border border-slate-700/50 text-emerald-400'
              }
              ${!isActive && isHovered ? 'opacity-0 translate-y-8' : 'opacity-100'}
           `}>
              <Icon size={24} strokeWidth={1.5} />
           </div>

           <h4 className={`font-mono text-lg font-bold mb-3 tracking-tight ${isActive ? 'text-white' : 'text-slate-200'}`}>
             {title}
           </h4>

           {/* Short Description */}
           <p className={`text-xs font-sans leading-relaxed transition-opacity duration-300
              ${isActive || isHovered ? 'opacity-0' : 'text-slate-500 opacity-100'}
           `}>
             Enterprise-grade solution for modern businesses
           </p>
        </div>

        {/* HOVER Effect Overlay */}
        {!isActive && (
            <div
                className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-violet-600/10 via-violet-500/5 to-transparent
                transition-all duration-500 ease-out p-6 pt-20 flex flex-col justify-end border-t border-violet-500/20
                ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}
                `}
            >
                <div className="text-slate-300">
                    <div className="w-8 h-8 bg-emerald-400/10 border border-emerald-400/30 rounded flex items-center justify-center mb-3 text-emerald-400">
                        <Icon size={16} strokeWidth={2} />
                    </div>
                    <p className="text-xs font-sans leading-tight text-slate-400">
                        Advanced analytics and real-time monitoring capabilities for enterprise operations.
                    </p>
                </div>
            </div>
        )}

        {/* ACTIVE Content */}
        <div className={`absolute bottom-6 left-6 right-6 transition-all duration-500 delay-100
            ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}
        `}>
            <p className="text-slate-400 text-xs mb-6 leading-relaxed font-sans">
              Comprehensive platform with AI-driven insights, seamless integration, and enterprise security standards.
            </p>
            <button className="w-full py-3 bg-violet-500 hover:bg-violet-600 text-white rounded font-mono text-xs font-bold transition-all shadow-lg shadow-violet-500/20 border border-violet-400/30 flex items-center justify-center gap-2">
                Initialize Module <ArrowRight size={14} strokeWidth={2}/>
            </button>
        </div>

        {/* Corner Indicator */}
        {!isActive && (
             <div className="absolute top-4 right-4">
                 <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
             </div>
        )}
      </div>
    </div>
  );
};

// --- Main Dark Theme Component ---

const DCHBIDesignDark = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCard, setActiveCard] = useState(1);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const services = [
      { title: "CRM Solutions", icon: Database },
      { title: "AI Analysis", icon: Cpu },
      { title: "Digital Sales", icon: Terminal },
  ];

  return (
    <div className="min-h-screen bg-[#0B0E11] font-sans text-slate-300 overflow-x-hidden">

      {/* ---------------- HEADER ---------------- */}
      <nav className="w-full z-50 bg-slate-900/30 backdrop-blur-sm border-b border-slate-800/50 py-5 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end h-12">
            <div className="flex items-center">
              <div className="flex items-center gap-3">
                 {/* Logo Icon - Tech Style */}
                 <div className="w-8 h-8 relative flex items-center justify-center">
                    <div className="absolute w-full h-full border border-emerald-400/50 rounded transform rotate-45"></div>
                    <div className="absolute w-1/2 h-1/2 bg-emerald-400 rounded-sm"></div>
                 </div>
                 {/* Logo Text */}
                 <div className="flex flex-col justify-center h-full">
                    <div className="font-mono text-sm font-bold text-slate-200 leading-none tracking-wider">DCH Business</div>
                    <div className="font-mono text-sm font-bold text-slate-200 leading-none tracking-wider">Innovations</div>
                    <div className="text-[0.6rem] text-slate-500 font-medium tracking-widest mt-1">大 昌 行 商 業 創 科</div>
                 </div>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6 mb-1">
               <a href="#" className="text-xs font-mono font-semibold text-slate-400 hover:text-emerald-400 transition-colors">Home</a>
               <a href="#" className="text-xs font-mono font-semibold text-slate-400 hover:text-emerald-400 transition-colors">About</a>
               <a href="#" className="text-xs font-mono font-semibold text-slate-400 hover:text-emerald-400 transition-colors">Services</a>
               <a href="#" className="text-xs font-mono font-semibold text-slate-400 hover:text-emerald-400 transition-colors">Contact</a>
            </div>
             {/* Mobile Menu Toggle */}
             <div className="md:hidden flex items-center">
              <button onClick={toggleMenu} className="text-slate-400 hover:text-emerald-400 p-2">
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ---------------- 1. HERO SECTION ---------------- */}
      <section className="w-full px-4 sm:px-6 lg:px-8 mb-16 pt-12">
        <div className="max-w-7xl mx-auto">
            <div className="w-full h-[500px] md:h-[600px] bg-gradient-to-br from-slate-900 via-violet-950/30 to-slate-900
                          rounded-lg
                          relative overflow-hidden border border-slate-800/50 flex items-center justify-center">

                {/* Grid Pattern Background */}
                <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: `linear-gradient(#34d399 1px, transparent 1px), linear-gradient(90deg, #34d399 1px, transparent 1px)`,
                    backgroundSize: '50px 50px'
                }}></div>

                {/* Glow Effects */}
                <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-violet-500/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-emerald-400/10 rounded-full blur-3xl"></div>

                <div className="relative z-10 text-center px-4">
                    <div className="inline-block mb-4 px-4 py-1.5 bg-emerald-400/10 border border-emerald-400/30 rounded-full">
                        <span className="font-mono text-xs text-emerald-400 font-semibold tracking-wider">ENTERPRISE GRADE</span>
                    </div>
                    <h1 className="font-mono text-4xl md:text-6xl font-bold text-white mb-4 leading-tight tracking-tight">
                        CHINA SAAS <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-violet-400">SOLUTION</span>
                    </h1>
                    <p className="text-slate-400 text-sm mb-10 max-w-md mx-auto font-sans">
                        Next-generation cloud infrastructure for modern enterprises
                    </p>
                    <button className="bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-slate-900 px-8 py-3 rounded font-mono text-sm font-bold shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all duration-300 inline-flex items-center gap-2 border border-emerald-300">
                        Initialize Consultation <Terminal size={16} />
                    </button>
                </div>
            </div>
        </div>
      </section>

      {/* ---------------- 2. ABOUT SECTION ---------------- */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image Panel */}
            <div className="relative rounded-lg overflow-hidden h-[450px] group border border-slate-800/50">
                <img
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                    alt="Architecture"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-violet-900/40 to-slate-900/60"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-8 left-8 text-white">
                    <div className="font-mono text-xs font-bold uppercase tracking-widest mb-2 text-emerald-400">ABOUT_US</div>
                    <div className="text-xl font-mono font-bold">Digital.Transform</div>
                </div>
                {/* Corner Accent */}
                <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-emerald-400/30"></div>
            </div>

            {/* Text Content */}
            <div className="relative">
                <h3 className="font-mono text-3xl font-bold mb-6 text-white">System.Overview</h3>
                <div className="w-16 h-0.5 bg-gradient-to-r from-emerald-400 to-violet-500 mb-8"></div>
                <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-800/50 relative">
                    <div className="absolute -top-3 -right-3 w-10 h-10 bg-slate-900 border border-emerald-400/50 rounded flex items-center justify-center text-emerald-400 text-lg font-mono">//</div>
                    <p className="text-slate-400 leading-relaxed mb-6 text-sm font-sans">
                       Advanced enterprise solutions leveraging cutting-edge technology stack. Designed for scalability, security, and seamless integration with existing infrastructure.
                    </p>
                    <a href="#" className="inline-flex items-center gap-2 text-emerald-400 font-mono font-bold text-xs hover:gap-4 transition-all border-b border-emerald-400/30 pb-1">
                        READ_MORE <ArrowRight size={14} />
                    </a>
                </div>
            </div>
        </div>
      </section>

      {/* ---------------- 3. SERVICES SECTION ---------------- */}
      <section className="py-20 bg-slate-900/30 relative overflow-hidden border-y border-slate-800/50">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
                <div className="max-w-xl">
                    <div className="inline-block mb-3 px-3 py-1 bg-violet-500/10 border border-violet-500/30 rounded">
                        <span className="font-mono text-[10px] text-violet-400 font-semibold tracking-widest">CORE_MODULES</span>
                    </div>
                    <h3 className="font-mono text-3xl font-bold leading-tight mb-3 tracking-tight text-white">
                        Service.Stack
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed max-w-md font-sans">
                        Comprehensive suite of enterprise-grade solutions powered by AI and cloud infrastructure.
                    </p>
                </div>

                {/* Navigation */}
                <div className="flex gap-2 mt-8 md:mt-0">
                    <button className="w-10 h-10 rounded border border-slate-700 bg-slate-900/50 flex items-center justify-center text-slate-500 hover:border-emerald-400/50 hover:text-emerald-400 transition-all">
                        <ChevronLeft size={18} strokeWidth={2} />
                    </button>
                    <button className="w-10 h-10 rounded bg-gradient-to-br from-emerald-400 to-emerald-500 text-slate-900 shadow-lg shadow-emerald-500/20 flex items-center justify-center hover:shadow-emerald-500/40 transition-all">
                        <ChevronRight size={18} strokeWidth={2} />
                    </button>
                </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                {services.map((service, index) => (
                    <ServiceCardDark
                        key={index}
                        index={index}
                        title={service.title}
                        icon={service.icon}
                        isActive={activeCard === index}
                        onClick={() => setActiveCard(index)}
                    />
                ))}
            </div>
         </div>
      </section>

      {/* ---------------- 4. WHAT'S NEW SECTION ---------------- */}
      <section className="py-24 bg-[#0B0E11]">
         <div className="max-w-7xl mx-auto px-6 md:px-16 py-12 bg-slate-900/30 rounded-lg border border-slate-800/50">
            <div className="grid md:grid-cols-2 gap-10 items-start">

               {/* Left Column */}
               <div className="flex flex-col h-full">
                   {/* Title Row */}
                   <div className="flex items-start gap-4 mb-8">
                        <div className="w-1 h-16 bg-gradient-to-b from-emerald-400 to-violet-500 rounded-full shrink-0"></div>
                        <h3 className="text-3xl md:text-4xl font-mono font-bold text-white leading-[1.1]">
                            Latest<br/>Updates
                        </h3>
                   </div>

                   {/* Image Row */}
                   <div className="w-full h-56 mb-6 rounded-lg overflow-hidden border border-slate-800/50">
                      <img
                        src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        alt="Architecture"
                        className="w-full h-full object-cover grayscale opacity-50 hover:opacity-70 transition-opacity"
                      />
                   </div>

                   {/* Bottom Row */}
                   <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mt-auto">
                       <p className="text-slate-500 text-xs font-sans leading-relaxed max-w-xs">
                            Continuous deployment of new features and system enhancements.
                       </p>
                       <div className="flex gap-2 shrink-0">
                            <button className="w-10 h-10 bg-slate-800/50 border border-slate-700 rounded flex items-center justify-center text-slate-400 hover:border-emerald-400/50 hover:text-emerald-400 transition-all">
                                <ChevronLeft size={18} />
                            </button>
                            <button className="w-10 h-10 bg-slate-800/50 border border-slate-700 rounded flex items-center justify-center text-slate-400 hover:border-emerald-400/50 hover:text-emerald-400 transition-all">
                                <ChevronRight size={18} />
                            </button>
                       </div>
                   </div>
               </div>

               {/* Right Column - What's New Card */}
               <div className="relative rounded-lg overflow-hidden h-[450px] border border-slate-800/50 flex flex-col bg-slate-950 group">
                    {/* TOP HALF */}
                    <div className="relative h-[60%] w-full overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1548603799-3874ee449561?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Canton Tower"
                            className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700 grayscale"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 to-violet-900/40"></div>
                    </div>

                    {/* BOTTOM HALF */}
                    <div className="relative h-[40%] bg-gradient-to-br from-violet-600/20 to-slate-900 border-t border-violet-500/30 p-8 flex flex-col justify-center">
                        <div className="inline-block mb-3 px-2 py-1 bg-violet-500/20 border border-violet-500/30 rounded self-start">
                            <span className="font-mono text-[9px] text-violet-400 font-semibold tracking-widest">RELEASE_NOTES</span>
                        </div>
                        <h4 className="text-3xl font-mono font-bold text-white mb-3 leading-tight">
                            v2.0.1
                        </h4>
                        <p className="text-slate-400 text-xs leading-relaxed max-w-xs font-sans">
                            Enhanced performance metrics and new AI-driven analytics dashboard.
                        </p>
                    </div>
               </div>
            </div>
         </div>
      </section>

      {/* ---------------- 5. FOOTER / CONTACT ---------------- */}
      <section className="relative w-full bg-[#0B0E11] py-20">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
               {/* Left Side - Info */}
               <div className="relative border border-slate-800/50 rounded-lg p-8 bg-slate-900/30">
                    <img
                       src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                       alt="CCTV Headquarters"
                       className="w-full h-48 object-cover rounded-lg grayscale opacity-40 mb-6"
                    />
                    <div className="inline-block mb-4 px-3 py-1 bg-emerald-400/10 border border-emerald-400/30 rounded">
                        <span className="font-mono text-[10px] text-emerald-400 font-semibold tracking-widest">CONTACT_INIT</span>
                    </div>
                    <h2 className="text-3xl font-mono font-bold text-white leading-tight mb-4">
                        Start.Session
                    </h2>
                    <p className="text-slate-400 text-xs leading-relaxed font-sans mb-6">
                        Initialize communication channel with our enterprise solutions team.
                    </p>
               </div>

               {/* Right Side - Form */}
               <div className="relative border border-slate-800/50 rounded-lg p-8 bg-slate-900/30">
                    <form className="space-y-4">
                        <div>
                           <label className="block text-slate-400 font-mono text-[10px] mb-1.5 tracking-wider">NAME_INPUT</label>
                           <input
                              type="text"
                              className="w-full h-10 rounded bg-slate-950 border border-slate-800 px-3 text-xs text-slate-300 font-mono focus:outline-none focus:border-emerald-400/50 transition-colors"
                              placeholder="Enter full name"
                           />
                        </div>
                        <div>
                           <label className="block text-slate-400 font-mono text-[10px] mb-1.5 tracking-wider">COMPANY_INPUT</label>
                           <input
                              type="text"
                              className="w-full h-10 rounded bg-slate-950 border border-slate-800 px-3 text-xs text-slate-300 font-mono focus:outline-none focus:border-emerald-400/50 transition-colors"
                              placeholder="Organization name"
                           />
                        </div>
                        <div>
                           <label className="block text-slate-400 font-mono text-[10px] mb-1.5 tracking-wider">EMAIL_INPUT</label>
                           <input
                              type="email"
                              className="w-full h-10 rounded bg-slate-950 border border-slate-800 px-3 text-xs text-slate-300 font-mono focus:outline-none focus:border-emerald-400/50 transition-colors"
                              placeholder="contact@company.com"
                           />
                        </div>
                        <div>
                           <label className="block text-slate-400 font-mono text-[10px] mb-1.5 tracking-wider">PHONE_INPUT</label>
                           <input
                              type="tel"
                              className="w-full h-10 rounded bg-slate-950 border border-slate-800 px-3 text-xs text-slate-300 font-mono focus:outline-none focus:border-emerald-400/50 transition-colors"
                              placeholder="+852 0000 0000"
                           />
                        </div>
                        <div>
                           <label className="block text-slate-400 font-mono text-[10px] mb-1.5 tracking-wider">MESSAGE_INPUT</label>
                           <textarea
                              className="w-full h-20 rounded bg-slate-950 border border-slate-800 px-3 py-2 text-xs text-slate-300 font-mono focus:outline-none focus:border-emerald-400/50 transition-colors resize-none"
                              placeholder="Describe your requirements..."
                           ></textarea>
                        </div>
                        <div className="pt-2">
                            <button
                               type="submit"
                               className="w-full py-3 bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-slate-900 rounded font-mono text-xs font-bold transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 border border-emerald-300 uppercase tracking-wider"
                            >
                               SUBMIT_REQUEST
                            </button>
                        </div>
                    </form>
               </div>
            </div>
         </div>
      </section>

      {/* Footer Bar */}
      <footer className="border-t border-slate-800/50 bg-slate-900/30 py-6">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
               <p className="text-slate-500 text-xs font-mono">© 2025 DCH Business Innovations. All rights reserved.</p>
               <div className="flex gap-4">
                  <a href="#" className="text-slate-500 hover:text-emerald-400 text-xs font-mono transition-colors">Privacy</a>
                  <a href="#" className="text-slate-500 hover:text-emerald-400 text-xs font-mono transition-colors">Terms</a>
                  <a href="#" className="text-slate-500 hover:text-emerald-400 text-xs font-mono transition-colors">Documentation</a>
               </div>
            </div>
         </div>
      </footer>
    </div>
  );
};

export default DCHBIDesignDark;
