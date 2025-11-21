import React, { useState } from 'react';
import { Menu, X, ArrowRight, Send, ChevronLeft, ChevronRight, ArrowUpRight, MapPin, Mail, Phone } from 'lucide-react';

// --- Components ---

// 1. Service Card Component (Complex Interaction: Hover Pop-up & Click Expand)
const ServiceCard = ({ index, isActive, onClick, icon: Icon, title }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`relative rounded-[30px] shadow-lg transition-all duration-500 ease-out overflow-hidden cursor-pointer border border-slate-100
        ${isActive ? 'bg-[#990033] md:scale-110 z-10 h-[450px]' : 'bg-white h-[400px] hover:-translate-y-2'}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <div className="relative h-full w-full p-8 flex flex-col">
        {/* Top Content (Icon & Title) */}
        <div className={`transition-all duration-300 z-20 ${isActive ? 'text-white' : 'text-slate-800'}`}>
           {/* Icon Container */}
           <div className={`
              transition-all duration-500 ease-in-out flex items-center justify-center rounded-2xl mb-6
              ${isActive
                  ? 'w-16 h-16 bg-white/10 backdrop-blur-md border border-white/20 text-white'
                  : 'w-16 h-16 bg-blue-50 text-blue-600'
              }
              ${!isActive && isHovered ? 'opacity-0 translate-y-10' : 'opacity-100'}
           `}>
              <Icon size={isActive ? 32 : 32} />
           </div>

           <h4 className={`text-2xl font-bold mb-3 ${isActive ? 'text-white' : 'text-slate-800'}`}>
             {title}
           </h4>

           {/* Short Description (Hidden on Hover/Active) */}
           <p className={`text-sm leading-relaxed transition-opacity duration-300
              ${isActive || isHovered ? 'opacity-0' : 'text-slate-500 opacity-100'}
           `}>
             Consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt.
           </p>
        </div>

        {/* HOVER Effect Overlay (Red Semicircle Popup) */}
        {!isActive && (
            <div
                className={`absolute bottom-0 left-0 w-full bg-[#990033] transition-transform duration-500 cubic-bezier(0.34, 1.56, 0.64, 1) p-8 pt-12 flex flex-col justify-end
                ${isHovered ? 'translate-y-0' : 'translate-y-[110%]'}
                `}
                style={{
                    height: '65%',
                    borderTopLeftRadius: '100%',
                    borderTopRightRadius: '100%',
                }}
            >
                <div className="text-white text-center transform translate-y-2">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3 text-white shadow-lg">
                        <Icon size={18} />
                    </div>
                    <p className="text-sm font-medium leading-tight">
                        Lorem ipsum dolor sit amet, consectetuer adipiscing elit.
                    </p>
                </div>
            </div>
        )}

        {/* ACTIVE Content (Full Description) */}
        <div className={`absolute bottom-8 left-8 right-8 transition-all duration-500 delay-100
            ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}
        `}>
            <p className="text-white/80 mb-8 leading-relaxed">
                Sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.
            </p>
            <button className="w-full py-4 bg-white text-[#990033] rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors shadow-lg flex items-center justify-center gap-2">
                Learn More <ArrowRight size={16}/>
            </button>
        </div>

        {/* Corner Arrow (Only visible when inactive) */}
        {!isActive && (
             <div className="absolute bottom-8 right-8">
                 <ArrowUpRight className="text-slate-300" size={24} />
             </div>
        )}
      </div>
    </div>
  );
};

// --- Main App Component ---

const DCHBIDesign = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCard, setActiveCard] = useState(1); // Default active card index

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const services = [
      { title: "CRM Solutions", icon: Send },
      { title: "AI Analysis", icon: Send },
      { title: "Digital Sales", icon: Send },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 overflow-x-hidden">

      {/* ---------------- HEADER ---------------- */}
      <nav className="w-full z-50 bg-white py-6 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end h-14">
            <div className="flex items-center">
              <div className="flex items-center gap-3">
                 {/* Logo Icon */}
                 <div className="w-8 h-10 relative flex items-center justify-center">
                    <div className="absolute w-full h-full border-[3px] border-[#C62E38] rounded-tr-xl rounded-bl-xl rounded-tl-sm rounded-br-sm transform -skew-x-6"></div>
                    <div className="absolute w-1/2 h-1/2 bg-[#C62E38] rounded-full top-1 right-1"></div>
                 </div>
                 {/* Logo Text */}
                 <div className="flex flex-col justify-center h-full">
                    <div className="text-lg font-bold text-slate-800 leading-none tracking-tight">DCH Business</div>
                    <div className="text-lg font-bold text-slate-800 leading-none tracking-tight">Innovations</div>
                    <div className="text-[0.65rem] text-slate-500 font-medium tracking-wider mt-1">大 昌 行 商 業 創 科</div>
                 </div>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8 mb-1">
               <a href="#" className="text-sm font-bold text-slate-600 hover:text-[#990033]">Home</a>
               <a href="#" className="text-sm font-bold text-slate-600 hover:text-[#990033]">About Us</a>
               <a href="#" className="text-sm font-bold text-slate-600 hover:text-[#990033]">Services</a>
               <a href="#" className="text-sm font-bold text-slate-600 hover:text-[#990033]">Contact</a>
            </div>
             {/* Mobile Menu Toggle */}
             <div className="md:hidden flex items-center">
              <button onClick={toggleMenu} className="text-slate-800 p-2">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ---------------- 1. HERO SECTION ---------------- */}
      <section className="w-full px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-7xl mx-auto">
            <div className="w-full h-[500px] md:h-[600px] bg-gradient-to-b from-[#E85C28] via-[#D43D32] to-[#990033]
                          rounded-tl-[0px] rounded-tr-[120px] rounded-br-[120px] rounded-bl-[120px]
                          md:rounded-tr-[180px] md:rounded-br-[180px] md:rounded-bl-[180px]
                          relative overflow-hidden shadow-2xl flex items-center justify-center">

                {/* Neon Glow Effects */}
                <div className="absolute top-1/2 right-0 translate-x-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full border-[20px] border-white/20 blur-xl opacity-60 pointer-events-none"></div>
                <div className="absolute top-1/2 right-0 translate-x-1/4 -translate-y-1/2 w-[580px] h-[580px] rounded-full border-[4px] border-white/60 blur-md opacity-80 pointer-events-none"></div>
                <div className="absolute top-1/2 right-0 translate-x-1/4 -translate-y-1/2 w-[580px] h-[580px] rounded-full border-[2px] border-white opacity-90 pointer-events-none mix-blend-overlay"></div>
                <div className="absolute bottom-0 left-0 -translate-x-1/4 translate-y-1/4 w-[500px] h-[500px] rounded-full border-[30px] border-white/5 blur-2xl pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 -translate-x-1/4 translate-y-1/4 w-[450px] h-[450px] rounded-full border-[2px] border-white/20 blur-sm opacity-50 pointer-events-none"></div>

                <div className="relative z-10 text-center px-4">
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-12 leading-tight tracking-wide drop-shadow-lg">
                        CHINA SAAS <br/> SOLUTION
                    </h1>
                    <button className="bg-white text-[#990033] px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-transform duration-300 inline-flex items-center gap-2">
                        Free Consultation Now
                    </button>
                </div>
            </div>
        </div>
      </section>

      {/* ---------------- 2. ABOUT SECTION ---------------- */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Image with Filters */}
            <div className="relative rounded-tr-[80px] rounded-bl-[80px] overflow-hidden shadow-xl h-[450px] group">
                <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Architecture" className="w-full h-full object-cover group-hover:scale-110 transition-duration-700 transition-transform grayscale contrast-125"/>
                <div className="absolute inset-0 bg-[#990033] mix-blend-multiply opacity-80"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <div className="absolute bottom-8 left-8 text-white">
                    <div className="text-sm font-bold uppercase tracking-widest mb-2 opacity-80">About Us</div>
                    <div className="text-2xl font-bold">Digital Transformation</div>
                </div>
            </div>

            {/* Text Content */}
            <div className="relative">
                <h3 className="text-[#990033] text-4xl font-bold mb-8">Lorem Ipsum</h3>
                <div className="w-20 h-1.5 bg-gradient-to-r from-[#E85C28] to-[#990033] mb-8 rounded-full"></div>
                <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm relative">
                    <div className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-[#E85C28] text-4xl font-serif leading-none">&rdquo;</div>
                    <p className="text-slate-700 leading-relaxed mb-6 text-lg font-medium">
                       Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.
                    </p>
                    <a href="#" className="inline-flex items-center gap-2 text-[#E85C28] font-bold uppercase tracking-wider text-sm hover:gap-4 transition-all">
                        Learn More <ArrowRight size={16} />
                    </a>
                </div>
            </div>
        </div>
      </section>

      {/* ---------------- 3. SERVICES SECTION (LOREM IPSUM) ---------------- */}
      <section className="py-20 bg-slate-50 relative overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Header Area - Updated layout */}
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
                <div className="max-w-xl">
                    {/* Updated Title Style */}
                    <h3 className="text-[#990033] text-5xl font-bold leading-none mb-4 tracking-tight">
                        LOREM <br/> IPSUM
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed max-w-md">
                        Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore.
                    </p>
                </div>

                {/* Navigation Buttons - Updated to match screenshot */}
                <div className="flex gap-3 mt-8 md:mt-0">
                    <button className="w-12 h-12 rounded-full border border-slate-300 bg-white flex items-center justify-center text-slate-500 hover:border-[#990033] hover:text-[#990033] transition-all shadow-sm">
                        <ChevronLeft size={24} />
                    </button>
                    <button className="w-12 h-12 rounded-full bg-[#990033] text-white shadow-lg shadow-red-900/20 flex items-center justify-center hover:bg-[#80002a] hover:scale-105 transition-all">
                        <ChevronRight size={24} />
                    </button>
                </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                {services.map((service, index) => (
                    <ServiceCard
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
      <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-6 md:px-16 py-16 bg-[#FFF9F5] rounded-[50px]">
            <div className="grid md:grid-cols-2 gap-12 items-start">

               {/* Left Column */}
               <div className="flex flex-col h-full">
                   {/* Title Row with Vertical Bar */}
                   <div className="flex items-start gap-6 mb-8">
                        <div className="w-3 h-20 bg-[#990033] rounded-sm shrink-0"></div>
                        <h3 className="text-4xl md:text-5xl font-bold text-[#990033] leading-[1.1]">
                            Lorem ipsum dolor<br/>sit amet
                        </h3>
                   </div>

                   {/* Image Row - Arch Shape */}
                   <div className="w-full h-64 mb-6">
                      <img
                        src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        alt="Architecture"
                        className="w-full h-full object-cover rounded-t-[100px] rounded-b-[30px] shadow-md grayscale"
                      />
                   </div>

                   {/* Bottom Row */}
                   <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mt-auto">
                       <p className="text-slate-600 text-sm font-medium leading-relaxed max-w-xs">
                            Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh.
                       </p>
                       <div className="flex gap-3 shrink-0">
                            <button className="w-12 h-12 bg-[#990033] rounded-xl flex items-center justify-center text-white hover:bg-[#80002a] transition-colors shadow-md">
                                <ChevronLeft size={24} />
                            </button>
                            <button className="w-12 h-12 bg-[#990033] rounded-xl flex items-center justify-center text-white hover:bg-[#80002a] transition-colors shadow-md">
                                <ChevronRight size={24} />
                            </button>
                       </div>
                   </div>
               </div>

               {/* Right Column - What's New Card (Black Top / Orange Bottom) */}
               <div className="relative rounded-[40px] overflow-hidden h-[500px] shadow-2xl flex flex-col bg-black group">
                    {/* TOP HALF */}
                    <div className="relative h-[60%] w-full overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1548603799-3874ee449561?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Canton Tower"
                            className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent"></div>
                    </div>

                    {/* BOTTOM HALF */}
                    <div className="relative h-[40%] bg-[#E85C28] -mt-12 z-10 rounded-tl-[80px] p-10 flex flex-col justify-center">
                        <h4 className="text-5xl font-bold text-white mb-4 leading-tight">
                            What's<br/>New
                        </h4>
                        <p className="text-white/90 text-xs leading-relaxed max-w-xs">
                            Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh.
                        </p>
                    </div>
               </div>
            </div>
         </div>
      </section>

      {/* ---------------- 5. FOOTER / CONTACT ---------------- */}
      <section className="relative w-full bg-white">
         <div className="flex flex-col lg:flex-row w-full min-h-[600px]">
            {/* Left Side: Image */}
            <div className="relative w-full lg:w-1/2 h-[400px] lg:h-auto overflow-hidden">
                 <img
                    src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                    alt="CCTV Headquarters"
                    className="w-full h-full object-cover grayscale contrast-125 brightness-90"
                 />
                 <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay"></div>
            </div>

            {/* Right Side: Form with Curve */}
            <div className="relative w-full lg:w-1/2 bg-[#990033] flex items-center justify-center p-8 lg:p-16">
                {/* The Bulge Curve */}
                <div className="hidden lg:block absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-[#990033] rounded-full z-10 pointer-events-none"></div>

                <div className="relative z-20 w-full max-w-lg flex flex-col lg:flex-row gap-12 items-center">
                    {/* Title inside bulge */}
                    <div className="text-center lg:text-left lg:-ml-32 mb-8 lg:mb-0 lg:w-48 shrink-0">
                        <h2 className="text-4xl font-bold text-white leading-tight tracking-widest mb-4">LOREM<br/>IPSUM</h2>
                        <p className="text-white/70 text-xs leading-relaxed">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
                    </div>

                    {/* Form */}
                    <form className="w-full space-y-4">
                        <div>
                           <label className="block text-white/80 text-xs mb-1">Name</label>
                           <input type="text" className="w-full h-10 rounded bg-white px-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-400" />
                        </div>
                        <div>
                           <label className="block text-white/80 text-xs mb-1">Company Name</label>
                           <input type="text" className="w-full h-10 rounded bg-white px-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-400" />
                        </div>
                        <div>
                           <label className="block text-white/80 text-xs mb-1">Email</label>
                           <input type="email" className="w-full h-10 rounded bg-white px-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-400" />
                        </div>
                        <div>
                           <label className="block text-white/80 text-xs mb-1">Phone</label>
                           <input type="tel" className="w-full h-10 rounded bg-white px-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-400" />
                        </div>
                        <div>
                           <label className="block text-white/80 text-xs mb-1">Message</label>
                           <textarea className="w-full h-24 rounded bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"></textarea>
                        </div>
                        <div className="pt-4">
                            <button className="w-full py-3 bg-white text-[#990033] rounded-full font-bold text-sm hover:bg-slate-100 transition-colors shadow-lg tracking-widest uppercase">Lorem Ipsum</button>
                        </div>
                    </form>
                </div>

                {/* Decorative border */}
                <div className="hidden lg:block absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] h-[460px] rounded-full border-[5px] border-white/20 z-0 pointer-events-none"></div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default DCHBIDesign;
