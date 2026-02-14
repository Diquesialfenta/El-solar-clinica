
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 py-7 px-8 md:px-12 lg:px-16 border-t-4 border-brand-orange">
      <div className="max-w-[1600px] mx-auto flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center space-x-5 group cursor-pointer bg-white/50 backdrop-blur-md p-2 rounded-2xl border border-white/50">
          <div className="relative">
            <div className="absolute -inset-2 bg-gradient-to-tr from-brand-orange to-brand-green rounded-xl blur-lg opacity-0 group-hover:opacity-40 transition-opacity"></div>
            <div className="relative w-12 h-12 flex items-center justify-center p-1 bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
               <svg className="w-full h-full transform group-hover:scale-110 transition-transform duration-500" viewBox="0 0 100 100">
                  <path d="M50 15 C30 15, 20 35, 20 60 C20 85, 45 95, 50 95 C55 95, 80 85, 80 60 C80 35, 70 15, 50 15" stroke="#fbc02d" strokeWidth="6" fill="none" />
                  <path d="M50 95 C60 95, 85 85, 85 60 C85 70, 75 90, 50 90 L50 95" fill="#88c440" />
                  <path d="M50 95 L50 60 C50 75, 40 95, 25 95 L50 95" fill="#88c440" />
                  <circle cx="50" cy="45" r="5" fill="#fbc02d" />
               </svg>
            </div>
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl font-display text-gray-900 leading-none tracking-tight">
              EL <span className="text-brand-orange">SOLAR</span>
            </h1>
            <div className="flex items-center space-x-2 mt-1">
              <div className="w-2 h-2 rounded-full bg-brand-green"></div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-500">
                Clínica Dental
              </p>
            </div>
          </div>
        </div>
        
        {/* Navigation - Enhanced Hover */}
        <div className="hidden lg:flex items-center space-x-12 text-[11px] font-black uppercase tracking-[0.25em] text-gray-400">
          {['Inicio', 'Nosotros', 'Servicios', 'Contacto'].map((item) => (
            <a key={item} href="#" className="hover:text-brand-green transition-all relative group py-2">
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-1 bg-brand-orange transition-all duration-300 group-hover:w-full rounded-full"></span>
            </a>
          ))}
        </div>

        {/* Action Button - Intense Gradient */}
        <button className="gradient-brand hover:scale-105 text-white px-8 py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-orange-glow transition-all active:scale-95 flex items-center group">
          <span className="mr-3">Agendar Ahora</span>
          <div className="w-5 h-5 bg-white/20 rounded-lg flex items-center justify-center group-hover:rotate-90 transition-transform">
             <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M12 4v16m8-8H4" />
             </svg>
          </div>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
