import React from 'react';

const FeaturesSection = () => {
  return (
    <div className="bg-[#0A0A0A] text-[#F3F4F6] py-24 px-4 sm:px-6 lg:px-8">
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
          
          {/* Box 1: Large Box (Takes 2 columns on desktop) */}
          <div className="md:col-span-2 bg-[#111111] border border-gray-800 rounded-2xl p-8 hover:border-indigo-500/50 transition-all duration-300 group">
            <div className="h-12 w-12 bg-indigo-600/20 rounded-xl flex items-center justify-center mb-6 border border-indigo-500/30 group-hover:scale-110 transition-transform">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="text-2xl font-semibold mb-3">Smart Automation</h3>
            <p className="text-gray-400 leading-relaxed">
              Let SHIVA AI handle repetitive coding tasks and data processing. Focus on building and designing while the AI takes care of the heavy lifting.
            </p>
          </div>

          {/* Box 2: Standard Box */}
          <div className="bg-[#111111] border border-gray-800 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-300 group">
            <div className="h-12 w-12 bg-cyan-600/20 rounded-xl flex items-center justify-center mb-6 border border-cyan-500/30 group-hover:scale-110 transition-transform">
              <span className="text-2xl">🧩</span>
            </div>
            <h3 className="text-xl font-semibold mb-3">Modular Architecture</h3>
            <p className="text-gray-400">
              Plug and play specific modules for web development, analytics, or daily management seamlessly.
            </p>
          </div>

          {/* Box 3: Standard Box */}
          <div className="bg-[#111111] border border-gray-800 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300 group">
            <div className="h-12 w-12 bg-purple-600/20 rounded-xl flex items-center justify-center mb-6 border border-purple-500/30 group-hover:scale-110 transition-transform">
              <span className="text-2xl">🚀</span>
            </div>
            <h3 className="text-xl font-semibold mb-3">Zero Latency</h3>
            <p className="text-gray-400">
              Optimized for high-speed local environments, ensuring maximum performance for your workflow.
            </p>
          </div>

          {/* Box 4: Large Box (Takes 2 columns) */}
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

export default FeaturesSection;