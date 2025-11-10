import { ArrowRight } from 'lucide-react';

export function PricingSection() {
  return (
    <section className="relative py-24 md:py-32 px-6 md:px-12 bg-black">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight" style={{ fontWeight: 800 }}>
          PRICING THAT
          <br />
          SCALES WITH YOU
        </h2>

        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed mb-8">
          No hidden fees. No per-user gouging. Pay for what you automate, not headcount.
        </p>

        <div className="border border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 backdrop-blur-xl rounded-2xl p-8 md:p-12 mb-8">
          <div className="text-cyan-400 text-5xl md:text-6xl font-bold mb-4" style={{ fontWeight: 800 }}>
            $497
            <span className="text-2xl text-gray-500 font-light">/mo</span>
          </div>
          <p className="text-gray-400 font-light mb-6">
            Starting price. Custom plans available for enterprise teams.
          </p>
          <div className="inline-block border-t border-cyan-500/20 pt-6">
            <p className="text-sm text-gray-500 font-light">
              Typical ROI: 10x within 90 days
            </p>
          </div>
        </div>

        <a
          href="#lead-capture"
          className="group inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium transition-colors duration-300"
        >
          <span>VIEW FULL PRICING DETAILS</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
        </a>
      </div>
    </section>
  );
}
