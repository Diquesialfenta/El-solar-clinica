
import React from 'react';

const About: React.FC = () => {
  return (
    <section className="relative py-32 overflow-hidden bg-white">
      {/* DECORATIVE COLOR BLOCKS - Aggressive brand presence */}
      <div className="absolute top-0 right-0 w-[45%] h-full bg-brand-green hidden lg:block -z-10 translate-x-20 transform skew-x-[-15deg] shadow-[-20px_0_50px_rgba(0,0,0,0.1)]"></div>
      <div className="absolute top-0 right-[44%] w-8 h-full bg-brand-orange hidden lg:block -z-10 transform skew-x-[-15deg]"></div>
      
      {/* Brand Ambient Colors */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-[100px]"></div>

      <div className="max-w-[1600px] mx-auto px-10 md:px-14 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* Left Side */}
        <div className="space-y-10 animate-fade-in-up">
          <header className="relative">
            {/* Removed the background "HELLO" text as requested */}
            <h2 className="font-script text-8xl text-gray-800 leading-none mb-4 relative z-10">¡Bienvenidos!</h2>
            <div className="flex items-center space-x-3">
               <div className="h-2 w-24 bg-brand-orange rounded-full shadow-[0_0_15px_rgba(251,192,45,0.4)]"></div>
               <div className="h-2 w-6 bg-brand-green rounded-full shadow-[0_0_15px_rgba(136,196,64,0.4)]"></div>
            </div>
          </header>

          <div className="space-y-8 text-gray-600 leading-relaxed text-xl relative">
            <p className="border-l-8 border-brand-green pl-6 py-4 bg-green-50/40 rounded-r-[2rem] shadow-sm">
              En <span className="text-gray-900 font-black uppercase tracking-tight">El Solar</span>, estamos aquí para brindarte el mejor cuidado dental con un enfoque personalizado. Queremos que tu experiencia sea <span className="text-brand-orange font-bold decoration-brand-orange decoration-2 underline underline-offset-8">cómoda, segura y satisfactoria.</span>
            </p>
            <p className="pl-6 font-medium">
              Somos un equipo de especialistas liderados por el <span className="text-brand-green font-bold text-2xl underline decoration-brand-orange decoration-4 underline-offset-4">Dr. Esvit Moraya Durand</span>. Combinamos experiencia y calidez para cuidar tu sonrisa.
            </p>
          </div>

          {/* Cards Vision/Mission - Colored Shadows and Borders */}
          <div className="grid grid-cols-1 gap-8 pt-4">
            <div className="relative group">
              <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-16 h-16 bg-brand-green text-white rounded-2xl flex items-center justify-center font-display text-3xl z-20 shadow-green-glow group-hover:rotate-12 transition-transform border-4 border-white">1</div>
              <div className="bg-white border-l-[10px] border-brand-orange rounded-[3rem] p-10 pl-16 shadow-orange-glow transition-all hover:scale-[1.02] border border-gray-100">
                <h4 className="font-display text-xl uppercase tracking-widest text-brand-orange mb-3">Nuestra Visión</h4>
                <p className="text-lg text-gray-500 font-medium italic leading-relaxed">
                  "Ser la clínica líder en Arequipa, destacando por excelencia, innovación y el compromiso genuino con la salud bucal integral."
                </p>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-16 h-16 bg-brand-green text-white rounded-2xl flex items-center justify-center font-display text-3xl z-20 shadow-green-glow group-hover:rotate-12 transition-transform border-4 border-white">2</div>
              <div className="bg-white border-l-[10px] border-brand-orange rounded-[3rem] p-10 pl-16 shadow-orange-glow transition-all hover:scale-[1.02] border border-gray-100">
                <h4 className="font-display text-xl uppercase tracking-widest text-brand-orange mb-3">Nuestra Misión</h4>
                <p className="text-lg text-gray-500 font-medium italic leading-relaxed">
                  "Proporcionar cuidados dentales excepcionales con tecnología de punta para ofrecerte resultados óptimos y una experiencia agradable."
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8">
            <button className="gradient-brand text-white px-14 py-6 rounded-[2.5rem] font-bold text-2xl shadow-orange-glow hover:brightness-110 hover:scale-105 transition-all flex items-center group relative overflow-hidden">
              <span className="relative z-10">Agendar Consulta</span>
              <div className="ml-5 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform relative z-10">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
          </div>
        </div>

        {/* Right Side: Collage with Aggressive Color Accents */}
        <div className="relative">
          {/* Intense pattern background */}
          <div className="absolute -top-12 -right-12 opacity-40 hidden lg:block">
            <svg width="220" height="220" viewBox="0 0 100 100" fill="white">
              <pattern id="dot-pattern-large" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="2" />
              </pattern>
              <rect width="100" height="100" fill="url(#dot-pattern-large)" />
            </svg>
          </div>

          <div className="grid grid-cols-2 gap-8 md:gap-10 relative z-10 p-6">
            {/* Image 1 */}
            <div className="aspect-square rounded-[4rem] overflow-hidden border-[12px] border-white shadow-2xl transform hover:scale-110 transition-transform duration-700 hover:rotate-3 group cursor-pointer relative">
              <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1974&auto=format&fit=crop" alt="Clínica" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-brand-orange/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            {/* Image 2 */}
            <div className="aspect-square rounded-[4rem] overflow-hidden border-[12px] border-white shadow-2xl transform translate-y-16 hover:scale-110 transition-transform duration-700 hover:-rotate-3 group cursor-pointer relative">
              <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop" alt="Tecnología" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-brand-green/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            {/* Image 3 */}
            <div className="aspect-square rounded-[4rem] overflow-hidden border-[12px] border-white shadow-2xl transform -translate-y-8 hover:scale-110 transition-transform duration-700 hover:-rotate-3 group cursor-pointer relative">
              <img src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=2070&auto=format&fit=crop" alt="Equipo" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-brand-orange/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            {/* Image 4 */}
            <div className="aspect-square rounded-[4rem] overflow-hidden border-[12px] border-white shadow-2xl transform translate-y-8 hover:scale-110 transition-transform duration-700 hover:rotate-3 group cursor-pointer relative">
              <img src="https://images.unsplash.com/photo-1629909608135-ca933065099a?q=80&w=2070&auto=format&fit=crop" alt="Sonrisa" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-brand-green/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </div>
          
          {/* Intense Design Accents - Spinning and Glowing */}
          <div className="absolute -bottom-20 -right-16 w-64 h-64 border-[24px] border-brand-orange/20 rounded-full -z-10 animate-[spin_12s_linear_infinite]"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-brand-orange/30 blur-[80px] -z-10"></div>
          <div className="absolute -top-10 -left-10 w-24 h-24 bg-brand-green/20 blur-[40px] rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default About;
