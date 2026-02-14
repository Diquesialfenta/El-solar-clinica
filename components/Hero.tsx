
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[95vh] flex items-center bg-white overflow-hidden pt-24 lg:pt-0">
      {/* BACKGROUND DESIGN ELEMENTS - INTENSIFIED */}
      <div className="absolute top-0 right-0 w-[45%] h-full bg-brand-green/5 hidden lg:block -z-10 border-l-[16px] border-brand-orange/20"></div>
      
      {/* Floating Blobs with Brand Colors */}
      <div className="absolute -top-[10%] -left-[5%] w-[600px] h-[600px] bg-brand-green/15 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-[30%] right-[10%] w-[500px] h-[500px] bg-brand-orange/15 rounded-full blur-[120px] pointer-events-none"></div>
      
      {/* Intense Pattern Overlay */}
      <div className="absolute bottom-20 left-20 w-48 h-48 opacity-20 hidden lg:block">
         <svg width="100%" height="100%" fill="#fbc02d">
            <pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse">
               <circle cx="3" cy="3" r="2.5" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#dots)" />
         </svg>
      </div>

      <div className="w-full max-w-[1600px] mx-auto px-10 md:px-14 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center relative z-10">
        
        {/* Left Side: Content */}
        <div className="lg:col-span-7 flex flex-col items-start order-2 lg:order-1 animate-fade-in-up">
          
          <div className="inline-flex items-center space-x-3 mb-8 bg-brand-orange/20 px-6 py-3 rounded-2xl border-2 border-brand-orange/30 shadow-orange-glow">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-green"></span>
            </span>
            <span className="text-[11px] font-black uppercase tracking-[0.3em] text-gray-800">Excelencia Odontológica</span>
          </div>
          
          <div className="mb-10 relative w-full overflow-visible">
            <h1 className="flex flex-col relative z-10 overflow-visible">
              <div className="inline-block relative overflow-visible pr-24">
                <span className="text-[11vw] lg:text-[8.5rem] font-display text-gray-900 tracking-normal leading-[0.8] uppercase inline-block whitespace-nowrap">
                  EL <span className="text-gradient">SOLAR</span>
                </span>
                {/* Underline accent */}
                <div className="absolute -bottom-2 left-0 w-1/2 h-4 bg-brand-green/10 rounded-full"></div>
              </div>
              <div className="flex items-center mt-6">
                <div className="h-2 w-24 bg-brand-orange rounded-full mr-6 shadow-orange-glow"></div>
                <span className="text-xl lg:text-3xl font-bold uppercase tracking-[0.4em] text-brand-green">
                  Clínica Dental
                </span>
              </div>
            </h1>
            <div className="absolute -top-12 -left-8 w-40 h-40 bg-brand-green opacity-10 rounded-full blur-3xl"></div>
          </div>

          <div className="relative mb-14 pl-10 group">
            <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-b from-brand-orange via-brand-green to-brand-orange rounded-full shadow-green-glow"></div>
            <div className="space-y-3">
              <h2 className="font-script text-6xl md:text-7xl text-gray-700 leading-tight">
                Cambiamos tu Sonrisa,
              </h2>
              <h2 className="font-display text-3xl md:text-5xl text-brand-green uppercase tracking-tight flex items-center">
                <span>Cambiamos tu vida</span>
                <span className="ml-6 h-1.5 w-20 bg-brand-orange rounded-full shadow-orange-glow"></span>
              </h2>
            </div>
          </div>

          <p className="text-lg md:text-2xl text-gray-500 max-w-xl leading-relaxed mb-16">
            Transformamos sonrisas con la tecnología más avanzada de <span className="text-gray-900 font-black border-b-4 border-brand-green pb-1">Arequipa</span>. Tu bienestar es nuestra prioridad absoluta.
          </p>

          <div className="flex flex-col sm:flex-row gap-8 w-full sm:w-auto">
            <button className="gradient-brand text-white px-14 py-7 rounded-[2.5rem] font-black text-xl shadow-orange-glow hover:scale-105 hover:brightness-110 transition-all duration-500 flex items-center justify-center group overflow-hidden relative">
              <span className="relative z-10 uppercase tracking-widest">Agendar Cita</span>
              <svg className="w-6 h-6 ml-4 group-hover:translate-x-2 transition-transform relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:left-[100%] transition-all duration-700"></div>
            </button>
            <button className="bg-white border-4 border-brand-green text-brand-green px-14 py-7 rounded-[2.5rem] font-black text-xl hover:bg-brand-green/5 transition-all duration-500 shadow-sm uppercase tracking-widest">
              Nuestros Servicios
            </button>
          </div>
        </div>

        {/* Right Side: Image with Intense Framing */}
        <div className="lg:col-span-5 order-1 lg:order-2 flex items-center justify-center relative">
          {/* Intense Color Background Shapes */}
          <div className="absolute -top-12 -right-12 w-full h-full bg-brand-orange/20 rounded-[5rem] rotate-6 -z-10 blur-sm"></div>
          <div className="absolute -bottom-10 -left-10 w-full h-full border-[15px] border-brand-green/20 rounded-[5rem] -rotate-6 -z-10"></div>
          
          <div className="relative w-full aspect-[4/5] lg:aspect-[3.5/4] max-w-[550px] group">
            <div className="relative z-10 w-full h-full rounded-[5rem] overflow-hidden shadow-green-glow border-[15px] border-white ring-2 ring-brand-orange/30">
              <img 
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=2070&auto=format&fit=crop" 
                alt="El Solar Clínica Dental" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-green/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            
            {/* Design accents */}
            <div className="absolute -bottom-12 -right-12 w-36 h-36 bg-brand-orange rounded-[4rem] -z-10 shadow-orange-glow animate-bounce-slow"></div>
            <div className="absolute -top-10 -left-10 w-24 h-24 bg-brand-green rounded-full -z-10 shadow-green-glow animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
