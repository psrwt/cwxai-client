export default function ProgressBar({ currentStep, totalSteps }) {
  const percent = (currentStep / totalSteps) * 100;
  
  return (
    <div className="w-full max-w-xl mb-6 group relative transition-all duration-300 hover:scale-[1.01] rounded-xl bg-stone-950">
      {/* Ambient glow effect */}
      <div className="absolute -inset-2 rounded-2xl bg-purple-600/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      {/* Progress container */}
      <div className="relative z-10 bg-purple-900/20 backdrop-blur-sm border border-white/10 rounded-2xl p-4 shadow-lg shadow-purple-900/10">
        {/* Progress track */}
        <div className="h-3 bg-black/30 rounded-full overflow-hidden shadow-inner">
          {/* Progress indicator */}
          <div
            className="h-full bg-gradient-to-r from-purple-500/90 to-fuchsia-500/90 rounded-full relative transition-all duration-700 ease-out"
            style={{ width: `${percent}%` }}
          >
            {/* Animated shimmer */}
            <div className="absolute inset-0 opacity-30 animate-shimmer bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
          </div>
        </div>

        {/* Step text */}
        <div className="mt-3 flex justify-between items-center">
          <span className="text-purple-300/80 font-medium text-sm">
            Step {currentStep}
          </span>
          <span className="text-purple-400/60 text-sm font-light">
            
          </span>
        </div>

        {/* Floating dots */}
        <div className="absolute top-5 right-4 flex space-x-1">
          {[...Array(totalSteps)].map((_, i) => (
            <div
              key={i}
              className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                i < currentStep ? 'bg-purple-500/80' : 'bg-white/10'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Animation styles */}
      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
}