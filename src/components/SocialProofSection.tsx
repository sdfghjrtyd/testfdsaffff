export function SocialProofSection() {
  const testimonials = [
    {
      quote: "trw.ai cut our support response time from 4 hours to 4 seconds. Game changer.",
      author: "Sarah Chen",
      role: "Head of Ops, TechFlow"
    },
    {
      quote: "We automated 80% of our CRM updates. Our sales team actually loves it.",
      author: "Marcus Rodriguez",
      role: "Sales Director, CloudSync"
    },
    {
      quote: "Booking meetings used to take 12 emails. Now it's done in one. Pure magic.",
      author: "Emily Watson",
      role: "Founder, GrowthLab"
    }
  ];

  return (
    <section className="relative py-24 md:py-32 px-6 md:px-12 bg-gradient-to-b from-gray-950 to-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight" style={{ fontWeight: 800 }}>
            TRUSTED BY
            <br />
            INDUSTRY LEADERS
          </h2>
          <p className="text-2xl md:text-3xl font-bold text-cyan-400 mb-2">
            $2.4M+ in time saved
          </p>
          <p className="text-gray-400 font-light">
            Across 500+ teams in 12 countries
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative border border-white/10 bg-white/5 backdrop-blur-xl rounded-xl p-8 hover:border-white/20 transition-all duration-300">
                <div className="text-4xl text-cyan-400/30 mb-4 font-serif">"</div>
                <p className="text-gray-300 font-light leading-relaxed mb-6">
                  {testimonial.quote}
                </p>
                <div className="border-t border-white/10 pt-4">
                  <p className="text-white font-bold text-sm" style={{ fontWeight: 700 }}>
                    {testimonial.author}
                  </p>
                  <p className="text-gray-500 text-xs font-light">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
