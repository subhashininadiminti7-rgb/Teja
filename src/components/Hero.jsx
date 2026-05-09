export default function Hero() {
  return (
    <section className="relative w-full h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 hover:scale-105"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')` 
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-blue-900/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
        <h1 className="text-4xl md:text-7xl font-black mb-6 tracking-tight animate-fade-in">
          Elevate Your <span className="text-blue-400">Digital</span> Presence
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed">
          మేము మీ ఆలోచనలను ఆధునిక సాంకేతికతతో అద్భుతమైన వెబ్ సొల్యూషన్స్‌గా మారుస్తాము. 
          వేగవంతమైన మరియు సురక్షితమైన వెబ్‌సైట్‌ల కోసం మమ్మల్ని సంప్రదించండి.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-full font-bold text-lg shadow-lg shadow-blue-500/30 transition-all active:scale-95">
            Start Journey
          </button>
          <button className="backdrop-blur-md bg-white/10 border border-white/20 hover:bg-white/20 text-white px-10 py-4 rounded-full font-bold text-lg transition-all">
            Watch Demo
          </button>
        </div>
      </div>

      {/* Bottom Curve Decor */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-16 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C58.47,104.28,125.72,108.59,191.85,103.26,252.12,98.46,285.4,70.83,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
}