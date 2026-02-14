
import React from 'react';

const Services: React.FC = () => {
  const serviceItems = [
    {
      title: "Implantología",
      description: "Reemplazamos dientes perdidos con implantes dentales que se insertan en el hueso maxilar. Nuestros especialistas evalúan tu salud ósea y diseñan un plan de tratamiento personalizado con tecnología Straumann.",
      icon: "🦷",
      color: "brand-green",
      bgClass: "bg-brand-green/5",
      borderClass: "border-brand-green/20",
      accentBg: "bg-brand-green",
      shadowClass: "shadow-green-glow"
    },
    {
      title: "Ortodoncia",
      description: "Corregimos la posición de tus dientes y mandíbula para mejorar la oclusión y la estética facial. Utilizamos los sistemas más modernos, desde brackets tradicionales hasta alineadores invisibles.",
      icon: "✨",
      color: "brand-orange",
      bgClass: "bg-brand-orange/5",
      borderClass: "border-brand-orange/20",
      accentBg: "bg-brand-orange",
      shadowClass: "shadow-orange-glow"
    },
    {
      title: "Endodoncia",
      description: "Tratamos la pulpa dental y los tejidos que rodean la raíz del diente. Realizamos procedimientos avanzados como la pulpectomía para salvar dientes dañados y devolverles su funcionalidad.",
      icon: "🔬",
      color: "brand-green",
      bgClass: "bg-brand-green/5",
      borderClass: "border-brand-green/20",
      accentBg: "bg-brand-green",
      shadowClass: "shadow-green-glow"
    },
    {
      title: "Periodoncia",
      description: "Prevenimos, diagnosticamos y tratamos enfermedades de las encías y el hueso de soporte. Realizamos limpiezas profundas y cirugías periodontales para mantener la base de tu sonrisa saludable.",
      icon: "🛡️",
      color: "brand-orange",
      bgClass: "bg-brand-orange/5",
      borderClass: "border-brand-orange/20",
      accentBg: "bg-brand-orange",
      shadowClass: "shadow-orange-glow"
    },
    {
      title: "Cirugía Maxilofacial",
      description: "Tratamos enfermedades y lesiones complejas de la boca, mandíbula y rostro. Expertos en la extracción de dientes incluidos y reconstrucción maxilar con precisión quirúrgica absoluta.",
      icon: "👨‍⚕️",
      color: "brand-green",
      bgClass: "bg-brand-green/5",
      borderClass: "border-brand-green/20",
      accentBg: "bg-brand-green",
      shadowClass: "shadow-green-glow"
    },
    {
      title: "Estética Dental",
      description: "Mejoramos la apariencia de tus dientes y sonrisa. Desde blanqueamientos dentales de alta potencia hasta carillas estéticas que transformarán por completo tu imagen personal.",
      icon: "💎",
      color: "brand-orange",
      bgClass: "bg-brand-orange/5",
      borderClass: "border-brand-orange/20",
      accentBg: "bg-brand-orange",
      shadowClass: "shadow-orange-glow"
    }
  ];

  return (
    <section className="relative py-44 bg-white overflow-hidden">
      {/* BRAND COLOR ACCENTS - Fondos laterales más potentes */}
      <div className="absolute top-0 left-0 w-1/4 h-full bg-brand-orange/10 -z-10 transform skew-x-[12deg] -translate-x-32"></div>
      <div className="absolute bottom-0 right-0 w-1/3 h-[80%] bg-brand-green/10 -z-10 rounded-tl-[12rem] border-l-[20px] border-white"></div>
      
      {/* Patrón de puntos con color de marca */}
      <div className="absolute top-1/4 left-10 w-40 h-80 opacity-30 hidden lg:block">
         <svg width="100%" height="100%" fill="#fbc02d">
            <pattern id="dots-services-colored" width="24" height="24" patternUnits="userSpaceOnUse">
               <circle cx="4" cy="4" r="3" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#dots-services-colored)" />
         </svg>
      </div>

      <div className="max-w-[1600px] mx-auto px-10 md:px-14 lg:px-20 relative z-10">
        
        {/* HEADER SECTION - Inyección de color sólido */}
        <div className="text-center mb-36">
          <header className="inline-block relative">
            <div className="relative z-10">
              <span className="font-script text-6xl md:text-8xl text-brand-green block mb-2 drop-shadow-md">Lo que hacemos</span>
              <div className="bg-gray-900 py-6 px-12 md:px-20 rounded-2xl transform -rotate-1 shadow-2xl">
                <h2 className="font-display text-4xl md:text-7xl lg:text-8xl text-white uppercase tracking-tighter leading-none">
                  Nuestras <span className="text-brand-orange">Especialidades</span>
                </h2>
              </div>
            </div>
            {/* Elemento decorativo detrás del bloque */}
            <div className="absolute -top-6 -right-6 -bottom-6 -left-6 bg-brand-green/20 rounded-[3rem] -z-10 rotate-2"></div>
          </header>
          
          <div className="mt-16 max-w-3xl mx-auto relative">
            <p className="text-xl md:text-2xl text-gray-600 font-semibold leading-relaxed">
              En <span className="text-brand-green font-black">El Solar</span> combinamos años de experiencia académica internacional con la calidez humana que tú mereces.
            </p>
            <div className="mt-8 flex justify-center space-x-4">
              <div className="w-20 h-2 bg-brand-orange rounded-full"></div>
              <div className="w-8 h-2 bg-brand-green rounded-full"></div>
            </div>
          </div>
        </div>

        {/* SERVICES GRID - Tarjetas con mucho más color y contraste */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14">
          {serviceItems.map((service, index) => (
            <div 
              key={index} 
              className={`group relative ${service.bgClass} rounded-[4.5rem] p-10 lg:p-14 border-4 ${service.borderClass} transition-all duration-500 hover:bg-white hover:shadow-2xl hover:-translate-y-4 flex flex-col h-full overflow-hidden`}
            >
              {/* Círculo de color de fondo al hover */}
              <div className={`absolute -top-20 -right-20 w-48 h-48 ${service.accentBg} opacity-0 group-hover:opacity-10 rounded-full transition-all duration-700`}></div>

              {/* Service Number/Icon - Sólido y vibrante */}
              <div className="mb-12 flex items-center justify-between relative z-10">
                <div className={`w-24 h-24 ${service.accentBg} rounded-3xl flex items-center justify-center text-5xl shadow-xl transform group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 border-4 border-white`}>
                  {service.icon}
                </div>
                <div className="flex flex-col items-end">
                  <span className={`text-6xl font-display text-gray-900 opacity-5 group-hover:opacity-20 transition-opacity`}>
                    0{index + 1}
                  </span>
                  <div className={`h-1.5 w-12 ${service.accentBg} rounded-full mt-2`}></div>
                </div>
              </div>

              {/* Text Content */}
              <div className="flex-grow relative z-10">
                <h4 className={`font-display text-2xl lg:text-3xl text-gray-900 uppercase tracking-tight mb-6 group-hover:text-brand-green transition-colors`}>
                  {service.title}
                </h4>
                <p className="text-gray-600 text-lg leading-relaxed font-medium">
                  {service.description}
                </p>
              </div>

              {/* Footer Card Decorative - BOTÓN ELIMINADO */}
              <div className="mt-12 pt-8 border-t-2 border-white flex items-center justify-end relative z-10">
                <div className={`w-4 h-4 rounded-full ${service.accentBg} animate-pulse shadow-lg`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM CTA - Trust Banner Potente */}
        <div className="mt-32 relative group">
          <div className="absolute -inset-4 bg-gradient-to-r from-brand-orange to-brand-green rounded-[6rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
          <div className="relative bg-brand-green py-16 px-10 md:px-24 rounded-[5.5rem] shadow-green-glow flex flex-col lg:flex-row justify-between items-center gap-12 border-[12px] border-white overflow-hidden">
            {/* Fondo dinámico del banner */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-white/10 skew-x-[-20deg] translate-x-32"></div>
            
            <div className="text-center lg:text-left relative z-10">
              <div className="inline-flex items-center space-x-3 mb-4 bg-white/20 px-4 py-2 rounded-full">
                <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
                <span className="text-white font-black text-[10px] uppercase tracking-widest">Confianza & Resultados</span>
              </div>
              <h3 className="text-white font-display text-4xl lg:text-6xl uppercase leading-none mb-6">
                ¿Listo para transformar <br /> <span className="text-gray-900">Tu sonrisa?</span>
              </h3>
              <p className="text-white/90 text-xl font-medium max-w-md">Agenda tu cita de evaluación hoy y descubre por qué somos los mejores.</p>
            </div>
            
            <button className="relative z-10 bg-gray-900 text-white px-20 py-10 rounded-[3rem] font-black uppercase tracking-widest text-2xl hover:bg-brand-orange hover:text-gray-900 hover:scale-105 active:scale-95 transition-all shadow-2xl flex items-center group/btn">
              Agendar Ahora
              <svg className="w-8 h-8 ml-6 group-hover/btn:translate-x-3 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Marca de agua de fondo con más color */}
      <div className="absolute bottom-10 left-10 pointer-events-none opacity-[0.05] select-none flex flex-col items-start">
        <span className="text-[12rem] font-display uppercase leading-none text-brand-green">EXCELENCIA</span>
        <span className="text-[12rem] font-display uppercase leading-none text-brand-orange -mt-10">DENTAL</span>
      </div>
    </section>
  );
};

export default Services;
