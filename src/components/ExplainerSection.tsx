import { ArrowRight, Zap, Cog, CheckCircle } from 'lucide-react';

interface ExplainerSectionProps {
  onGetStartedClick: () => void;
}

export function ExplainerSection({ onGetStartedClick }: ExplainerSectionProps) {
  const steps = [
    {
      icon: Zap,
      title: 'Connect Your Tools',
      description: 'Link your email, CRM, calendar—takes 60 seconds'
    },
    {
      icon: Cog,
      title: 'AI Learns Your Workflow',
      description: 'Our agents study your patterns and preferences'
    },
    {
      icon: CheckCircle,
      title: 'Watch It Run',
      description: '24/7 automation with zero manual work'
    }
  ];

  return (
    <section id="explainer" className="relative py-24 md:py-32 px-6 md:px-12 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight" style={{ fontWeight: 800 }}>
            HOW IT WORKS
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            From setup to automation in under 10 minutes. No code, no complexity.
          </p>
        </div>

        <div className="relative mb-16">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent hidden md:block" />

          <div className="grid md:grid-cols-3 gap-8 relative">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-cyan-500/50">
                  {index + 1}
                </div>

                <div className="border border-cyan-500/20 bg-black/40 backdrop-blur-xl rounded-xl p-8 pt-12 text-center hover:border-cyan-500/40 transition-all duration-300">
                  <step.icon className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2 text-white" style={{ fontWeight: 700 }}>
                    {step.title}
                  </h3>
                  <p className="text-gray-400 font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative border border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 backdrop-blur-xl rounded-2xl p-12 text-center">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-2xl blur-2xl opacity-50" />
          <div className="relative">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight" style={{ fontWeight: 800 }}>
              SEE IT IN ACTION
            </h3>
            <p className="text-gray-400 font-light mb-8 max-w-2xl mx-auto leading-relaxed">
              Watch a 60-second demo of trw.ai handling customer support, updating your CRM, and booking meetings—all automatically.
            </p>

            <div className="bg-gray-900/50 border border-cyan-500/20 rounded-xl aspect-video max-w-3xl mx-auto mb-8 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 cursor-pointer hover:scale-110 transition-transform duration-300">
                  <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1" />
                </div>
                <p className="text-gray-500 text-sm font-light">Demo video coming soon</p>
              </div>
            </div>

            <button
              onClick={onGetStartedClick}
              className="group relative inline-flex items-center gap-2"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/40 via-blue-500/40 to-cyan-500/40 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative border border-cyan-500/30 bg-black/50 backdrop-blur-xl rounded-lg px-8 md:px-12 py-4 md:py-5 hover:bg-cyan-500/10 hover:border-cyan-400/60 transition-all duration-300 flex items-center gap-2">
                <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-cyan-400 text-transparent bg-clip-text font-bold text-sm md:text-base tracking-wide">
                  GET EARLY ACCESS
                </span>
                <ArrowRight className="w-5 h-5 text-cyan-400" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
