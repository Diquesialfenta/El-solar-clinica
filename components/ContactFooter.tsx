
import React from 'react';

const ContactFooter: React.FC = () => {
  return (
    <footer className="relative bg-gray-50 pt-32 pb-16 overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-r from-brand-orange via-brand-green to-brand-orange"></div>
      
      {/* Background brand accents */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none select-none">
        <div className="absolute top-20 left-10 text-[15rem] font-display uppercase -rotate-12">SOLAR</div>
      </div>

      <div className="max-w-[1600px] mx-auto px-10 md:px-14 lg:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-0 items-start">
          
          {/* LEFT COLUMN: BRAND & SOCIALS */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start space-y-12">
            {/* Logo Re-imagined for Footer */}
            <div className="flex items-center space-x-6">
              <div className="w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center p-2 border-2 border-gray-100">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <path d="M50 15 C30 15, 20 35, 20 60 C20 85, 45 95, 50 95 C55 95, 80 85, 80 60 C80 35, 70 15, 50 15" stroke="#fbc02d" strokeWidth="6" fill="none" />
                  <path d="M50 95 C60 95, 85 85, 85 60 C85 70, 75 90, 50 90 L50 95" fill="#88c440" />
                  <path d="M50 95 L50 60 C50 75, 40 95, 25 95 L50 95" fill="#88c440" />
                  <circle cx="50" cy="45" r="5" fill="#fbc02d" />
                </svg>
              </div>
              <div className="flex flex-col">
                <h2 className="text-4xl font-display text-gray-900 leading-none tracking-tighter">
                  EL <span className="text-brand-orange">SOLAR</span>
                </h2>
                <p className="text-sm font-black uppercase tracking-[0.4em] text-brand-green mt-2">Clínica Dental</p>
              </div>
            </div>

            {/* Contact Information List */}
            <div className="flex flex-col space-y-6 w-full max-w-md">
              <a href="mailto:elsolardental@gmail.com" className="group flex items-center p-4 rounded-2xl hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-100">
                <div className="w-14 h-14 bg-gray-900 text-white rounded-xl flex items-center justify-center shadow-lg group-hover:bg-brand-orange transition-colors">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div className="ml-5">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Email Corporativo</p>
                  <p className="text-lg font-bold text-gray-800">elsolardental@gmail.com</p>
                </div>
              </a>

              <a href="#" className="group flex items-center p-4 rounded-2xl hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-100">
                <div className="w-14 h-14 bg-gray-900 text-white rounded-xl flex items-center justify-center shadow-lg group-hover:bg-brand-green transition-colors">
                  <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.441 1.441 1.441c.795 0 1.439-.645 1.439-1.441s-.644-1.44-1.439-1.44z"/></svg>
                </div>
                <div className="ml-5">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Instagram</p>
                  <p className="text-lg font-bold text-gray-800">@elsolarclinicadental</p>
                </div>
              </a>

              <a href="#" className="group flex items-center p-4 rounded-2xl hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-100">
                <div className="w-14 h-14 bg-gray-900 text-white rounded-xl flex items-center justify-center shadow-lg group-hover:bg-brand-orange transition-colors">
                  <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
                </div>
                <div className="ml-5">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Facebook</p>
                  <p className="text-lg font-bold text-gray-800">El Solar Clínica Dental</p>
                </div>
              </a>
            </div>
          </div>

          {/* MIDDLE SEPARATOR */}
          <div className="lg:col-span-1 flex justify-center py-10 lg:py-0">
            <div className="w-px lg:w-[2px] h-full bg-gradient-to-b from-transparent via-gray-200 to-transparent"></div>
          </div>

          {/* RIGHT COLUMN: BRANCHES (SEDES) */}
          <div className="lg:col-span-6 flex flex-col space-y-16">
            
            {/* Sede Bustamante */}
            <div className="relative group">
              <header className="mb-8">
                <span className="text-xs font-black uppercase tracking-[0.3em] text-brand-orange block mb-2">Arequipa - Sede Principal</span>
                <h3 className="font-display text-3xl text-gray-900 uppercase tracking-tighter">Sede Jose Luis Bustamante y Rivero</h3>
              </header>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex items-center space-x-5">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center text-brand-green border border-gray-100 group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">WhatsApp</p>
                    <p className="text-2xl font-display text-gray-800 tracking-tight">958 633 739</p>
                  </div>
                </div>

                <div className="flex items-center space-x-5">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center text-brand-orange border border-gray-100 group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Dirección</p>
                    <p className="text-xl font-bold text-gray-800 tracking-tight leading-tight">Urb. Solar del Bosque A-2</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Separator line for sedes */}
            <div className="h-[2px] w-full bg-gray-100 rounded-full relative">
               <div className="absolute top-1/2 left-0 w-1/4 h-full bg-brand-green -translate-y-1/2"></div>
            </div>

            {/* Sede Yanahuara */}
            <div className="relative group">
              <header className="mb-8">
                <span className="text-xs font-black uppercase tracking-[0.3em] text-brand-green block mb-2">Arequipa - Sede Histórica</span>
                <h3 className="font-display text-3xl text-gray-900 uppercase tracking-tighter">Sede Yanahuara</h3>
              </header>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex items-center space-x-5">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center text-brand-green border border-gray-100 group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">WhatsApp</p>
                    <p className="text-2xl font-display text-gray-800 tracking-tight">903 579 500</p>
                  </div>
                </div>

                <div className="flex items-center space-x-5">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center text-brand-orange border border-gray-100 group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Dirección</p>
                    <p className="text-xl font-bold text-gray-800 tracking-tight leading-tight">Urb. Magisterial N°2, A9</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* BOTTOM COPYRIGHT BAR */}
        <div className="mt-24 pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center space-x-4">
             <div className="w-2 h-2 rounded-full bg-brand-green"></div>
             <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">© 2024 El Solar Clínica Dental - Todos los derechos reservados</p>
          </div>
          <div className="flex space-x-8">
            <a href="#" className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-brand-orange transition-colors">Términos</a>
            <a href="#" className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-brand-green transition-colors">Privacidad</a>
            <a href="#" className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-brand-orange transition-colors">Mapa del sitio</a>
          </div>
        </div>
      </div>

      {/* Extreme background decoration */}
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-brand-green/5 rounded-full blur-[100px] -z-10"></div>
      <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-brand-orange/5 rounded-full blur-[100px] -z-10"></div>
    </footer>
  );
};

export default ContactFooter;
