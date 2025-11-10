import { AlertCircle, Clock, FileX } from 'lucide-react';

export function ProblemSection() {
  const problems = [
    {
      icon: AlertCircle,
      title: 'Endless Support Tickets',
      description: 'Your team drowning in repetitive customer questions'
    },
    {
      icon: FileX,
      title: 'Manual CRM Updates',
      description: 'Hours wasted on data entry instead of closing deals'
    },
    {
      icon: Clock,
      title: 'Missed Appointments',
      description: 'Lost revenue from scheduling chaos and no-shows'
    }
  ];

  return (
    <section className="relative py-24 md:py-32 px-6 md:px-12 bg-gradient-to-b from-black to-gray-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight" style={{ fontWeight: 800 }}>
            YOUR TEAM IS
            <br />
            BURNING OUT
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            Manual workflows don't scale. Your competitors are already automating—are you?
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative border border-red-500/20 bg-black/40 backdrop-blur-xl rounded-xl p-8 hover:border-red-500/40 transition-all duration-300">
                <problem.icon className="w-12 h-12 text-red-400 mb-4" />
                <h3 className="text-xl font-bold mb-2 text-white" style={{ fontWeight: 700 }}>
                  {problem.title}
                </h3>
                <p className="text-gray-400 font-light leading-relaxed">
                  {problem.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <div className="inline-block border-t border-cyan-500/30 pt-8">
            <p className="text-xl md:text-2xl text-white font-bold mb-2" style={{ fontWeight: 700 }}>
              trw.ai automates the chaos.
            </p>
            <p className="text-gray-400 font-light">
              Intelligent workflows that run 24/7—no coffee breaks needed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
