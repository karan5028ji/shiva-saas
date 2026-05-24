import React from 'react';

// --- 1. HERO SECTION COMPONENT ---
const HeroSection = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F3F4F6] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600 rounded-full blur-[120px] opacity-20"></div>

      {/* Content */}
      <div className="z-10 text-center max-w-4xl mx-auto py-20">
        <div className="mb-6 inline-block px-4 py-1.5 rounded-full border border-gray-800 bg-gray-900/50 backdrop-blur-sm text-sm text-indigo-400 font-medium">
          ✨ Introducing SHIVA AI 2.0
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
          Automate your workflow with <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
            Intelligent Modular AI
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          The ultimate platform for modern teams. Connect your tools, train your models, and watch your productivity scale effortlessly in a highly secure environment.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(99,102,241,0.4)] w-full sm:w-auto">
            Start Free Trial
          </button>
          <button className="px-8 py-4 bg-transparent border border-gray-700 hover:border-gray-500 text-white rounded-lg font-semibold transition-all duration-300 w-full sm:w-auto">
            View Live Demo
          </button>
        </div>
      </div>
    </div>
  );
};

// --- 2. FEATURES SECTION COMPONENT ---
const FeaturesSection = () => {
  return (
    <div className="bg-[#0A0A0A] text-[#F3F4F6] pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Powering your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Digital Workspace</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Everything you need to automate tasks, integrate tools, and scale your productivity.
          </p>
        </div>
        
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="md:col-span-2 bg-[#111111] border border-gray-800 rounded-2xl p-8 hover:border-indigo-500/50 transition-all duration-300 group">
            <div className="h-12 w-12 bg-indigo-600/20 rounded-xl flex items-center justify-center mb-6 border border-indigo-500/30 group-hover:scale-110 transition-transform">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="text-2xl font-semibold mb-3">Smart Automation</h3>
            <p className="text-gray-400 leading-relaxed">
              Let SHIVA AI handle repetitive coding tasks and data processing. Focus on building and designing while the AI takes care of the heavy lifting.
            </p>
          </div>

          <div className="bg-[#111111] border border-gray-800 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-300 group">
            <div className="h-12 w-12 bg-cyan-600/20 rounded-xl flex items-center justify-center mb-6 border border-cyan-500/30 group-hover:scale-110 transition-transform">
              <span className="text-2xl">🧩</span>
            </div>
            <h3 className="text-xl font-semibold mb-3">Modular Architecture</h3>
            <p className="text-gray-400">
              Plug and play specific modules for web development, analytics, or daily management seamlessly.
            </p>
          </div>

          <div className="bg-[#111111] border border-gray-800 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300 group">
            <div className="h-12 w-12 bg-purple-600/20 rounded-xl flex items-center justify-center mb-6 border border-purple-500/30 group-hover:scale-110 transition-transform">
              <span className="text-2xl">🚀</span>
            </div>
            <h3 className="text-xl font-semibold mb-3">Zero Latency</h3>
            <p className="text-gray-400">
              Optimized for high-speed local environments, ensuring maximum performance for your workflow.
            </p>
          </div>

          <div className="md:col-span-2 bg-[#111111] border border-gray-800 rounded-2xl p-8 hover:border-emerald-500/50 transition-all duration-300 relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-64 h-64 bg-emerald-600/10 rounded-full blur-3xl group-hover:bg-emerald-600/20 transition-all"></div>
            <div className="relative z-10">
              <div className="h-12 w-12 bg-emerald-600/20 rounded-xl flex items-center justify-center mb-6 border border-emerald-500/30 group-hover:scale-110 transition-transform">
                <span className="text-2xl">🔒</span>
              </div>
              <h3 className="text-2xl font-semibold mb-3">Enterprise-Grade Security</h3>
              <p className="text-gray-400 leading-relaxed">
                Your data never leaves your system. The AI operates securely in your local environment, giving you complete control over your assets.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

// --- 3. MAIN APP COMPONENT ---
function App() {
  return (
    <div className="bg-[#0A0A0A] min-h-screen font-sans">
      <HeroSection />
      <FeaturesSection />
    </div>
  );
}

// Yahan sirf ek hi export default hoga
export default App;