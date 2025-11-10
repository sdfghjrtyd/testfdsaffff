import { ParticleField } from './ParticleField';

interface HeroSectionProps {
  onJoinClick: () => void;
  onLearnMoreClick: () => void;
}

export function HeroSection({ onJoinClick, onLearnMoreClick }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 md:px-12 pt-24">
      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 md:space-y-10 text-center lg:text-left z-10">
          <div className="text-[10px] tracking-[0.2em] text-gray-600 font-medium uppercase">
            Limited Spots Available
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight" style={{ fontWeight: 800 }}>
            AUTOMATE
            <br />
            INTELLIGENTLY
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-lg mx-auto lg:mx-0 font-light leading-relaxed">
            Stop wasting time on repetitive tasks. Let AI handle your support, CRM, and scheduling—while you scale.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start">
            <button
              onClick={onJoinClick}
              className="group relative inline-block"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/40 via-blue-500/40 to-cyan-500/40 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative border border-cyan-500/30 bg-black/50 backdrop-blur-xl rounded-lg px-8 md:px-12 py-4 md:py-5 hover:bg-cyan-500/10 hover:border-cyan-400/60 transition-all duration-300">
                <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-cyan-400 text-transparent bg-clip-text font-bold text-sm md:text-base tracking-wide">
                  JOIN THE INNER CIRCLE
                </span>
              </div>
            </button>

            <button
              onClick={onLearnMoreClick}
              className="border border-white/20 bg-white/5 backdrop-blur-xl rounded-lg px-8 md:px-12 py-4 md:py-5 hover:bg-white/10 hover:border-white/40 transition-all duration-300 text-white font-medium text-sm md:text-base tracking-wide"
            >
              SEE HOW IT WORKS
            </button>
          </div>

          <div className="pt-8 text-sm text-gray-500 font-light">
            Join 500+ teams saving 10+ hours per week
          </div>
        </div>

        <div className="relative h-[400px] md:h-[600px] flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-cyan-500/20 blur-3xl" />
          <div className="relative w-full h-full">
            <ParticleField />
          </div>
        </div>
      </div>
    </section>
  );
}
