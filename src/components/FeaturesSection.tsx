import { MessageSquare, Database, Calendar } from 'lucide-react';

export function FeaturesSection() {
  const features = [
    {
      icon: MessageSquare,
      title: 'AI Customer Support',
      description: 'Instant replies, 24/7 availability, human-like tone. Your customers get help immediately—no wait times.',
      benefit: 'Reduce support costs by 70%'
    },
    {
      icon: Database,
      title: 'CRM Integrations',
      description: 'Sync with HubSpot, Salesforce, and more—zero manual entry. Data flows automatically where it needs to go.',
      benefit: 'Save 8+ hours per week'
    },
    {
      icon: Calendar,
      title: 'Appointment Setting',
      description: 'Smart scheduling via email, chat, or voice. AI handles booking, reminders, and rescheduling.',
      benefit: 'Book 3x more meetings'
    }
  ];

  return (
    <section id="features" className="relative py-24 md:py-32 px-6 md:px-12 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight" style={{ fontWeight: 800 }}>
            WORKFLOWS THAT
            <br />
            NEVER SLEEP
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            Three core automations that transform how your business operates.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative border border-cyan-500/20 bg-black/40 backdrop-blur-xl rounded-xl p-8 hover:border-cyan-500/40 transition-all duration-300 h-full flex flex-col">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-cyan-400" />
                </div>

                <h3 className="text-2xl font-bold mb-3 text-white" style={{ fontWeight: 700 }}>
                  {feature.title}
                </h3>

                <p className="text-gray-400 font-light leading-relaxed mb-6 flex-grow">
                  {feature.description}
                </p>

                <div className="border-t border-cyan-500/20 pt-4">
                  <p className="text-cyan-400 font-medium text-sm">
                    {feature.benefit}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#explainer"
            className="inline-block text-cyan-400 hover:text-cyan-300 font-medium text-sm tracking-wide transition-colors duration-300"
          >
            LEARN MORE →
          </a>
        </div>
      </div>
    </section>
  );
}
