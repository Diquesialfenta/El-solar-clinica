
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Team from './components/Team';
import Spaces from './components/Spaces';
import Technology from './components/Technology';
import Services from './components/Services';
import ContactFooter from './components/ContactFooter';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col selection:bg-brand-green selection:text-white bg-white">
      <Navbar />
      <main className="flex-grow">
        {/* Decorative elements across the whole page to boost branding */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
           <div className="absolute top-[15%] -left-[10%] w-[40vw] h-[40vw] bg-brand-green/5 rounded-full blur-[120px]"></div>
           <div className="absolute bottom-[10%] -right-[10%] w-[35vw] h-[35vw] bg-brand-orange/5 rounded-full blur-[120px]"></div>
        </div>

        <Hero />
        <About />
        <Team />
        <Spaces />
        <Technology />
        <Services />
        <ContactFooter />
      </main>
      
      {/* Botón Flotante de WhatsApp - Premium Design */}
      <div className="fixed bottom-10 right-10 z-[100] group flex items-center">
        {/* Mensaje emergente */}
        <div className="mr-4 bg-white px-6 py-3 rounded-2xl shadow-2xl border-l-4 border-[#25D366] opacity-0 group-hover:opacity-100 translate-x-10 group-hover:translate-x-0 transition-all duration-500 pointer-events-none hidden md:block">
          <p className="text-gray-800 font-bold text-sm whitespace-nowrap">¡Hola! ¿Cómo podemos ayudarte?</p>
        </div>

        <button className="relative w-20 h-20 bg-gradient-to-tr from-[#128C7E] to-[#25D366] text-white rounded-full shadow-[0_15px_40px_rgba(37,211,102,0.6)] hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center overflow-hidden">
          {/* Animated rings */}
          <span className="absolute inset-0 rounded-full border-4 border-white/20 animate-ping"></span>
          
          <svg className="w-10 h-10 relative z-10" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.025 3.207L6.233 18.25l3.22-.942c.812.445 1.708.68 2.578.681 3.181 0 5.767-2.586 5.768-5.767 0-3.18-2.585-5.766-5.768-5.766zM15.44 14.156c-.194.545-1.127 1.01-1.554 1.076-.39.06-.884.094-2.434-.528-1.547-.621-2.545-2.193-2.622-2.296-.078-.103-.63-.838-.63-1.597 0-.76.398-1.134.54-1.288.142-.154.31-.193.414-.193h.298c.096 0 .225-.036.35.263.13.31.446 1.085.485 1.162.039.077.065.167.013.27-.052.103-.078.167-.156.257-.077.09-.161.203-.23.272-.077.077-.158.162-.068.315.09.153.4.66.86 1.066.592.524 1.088.687 1.244.764.156.077.247.064.338-.04.09-.104.389-.452.493-.605.103-.154.207-.128.35-.077.143.051.907.428 1.063.506.155.077.259.116.297.18.039.064.039.373-.156.918z" />
          </svg>
          
          {/* Shine effect */}
          <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:left-[100%] transition-all duration-1000"></div>
        </button>
      </div>
    </div>
  );
};

export default App;
