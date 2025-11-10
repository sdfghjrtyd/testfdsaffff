import { useState } from 'react';
import { Shield } from 'lucide-react';

export function LeadCaptureSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    automation: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsSuccess(true);
    setIsSubmitting(false);

    setTimeout(() => {
      setFormData({ name: '', email: '', company: '', automation: '' });
      setIsSuccess(false);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section className="relative py-24 md:py-32 px-6 md:px-12 bg-gradient-to-b from-black to-gray-950">
      <div className="max-w-4xl mx-auto">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-2xl blur-3xl opacity-50" />

          <div className="relative border border-cyan-500/20 bg-black/60 backdrop-blur-xl rounded-2xl p-8 md:p-12">
            {!isSuccess ? (
              <>
                <div className="text-center mb-10">
                  <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight" style={{ fontWeight: 800 }}>
                    START AUTOMATING
                    <br />
                    IN 48 HOURS
                  </h2>
                  <p className="text-lg text-gray-400 font-light leading-relaxed">
                    Book a free strategy session. We'll analyze your workflow and show you exactly what trw.ai can automate.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/5 border border-cyan-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/60 focus:bg-white/10 transition-all duration-300"
                        placeholder="John Smith"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/5 border border-cyan-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/60 focus:bg-white/10 transition-all duration-300"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      required
                      className="w-full bg-white/5 border border-cyan-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/60 focus:bg-white/10 transition-all duration-300"
                      placeholder="Your Company Inc."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      What do you want to automate? (Optional)
                    </label>
                    <textarea
                      name="automation"
                      value={formData.automation}
                      onChange={handleChange}
                      rows={3}
                      className="w-full bg-white/5 border border-cyan-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/60 focus:bg-white/10 transition-all duration-300 resize-none"
                      placeholder="Customer support, CRM updates, appointment scheduling..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-cyan-500/40 via-blue-500/40 to-cyan-500/40 hover:from-cyan-500/60 hover:via-blue-500/60 hover:to-cyan-500/60 border border-cyan-400/50 text-white font-bold py-4 rounded-lg uppercase tracking-wider transition-all duration-300 disabled:opacity-50"
                  >
                    {isSubmitting ? 'BOOKING YOUR SPOT...' : 'BOOK FREE STRATEGY SESSION'}
                  </button>

                  <div className="flex items-center justify-center gap-2 text-xs text-gray-500 font-light">
                    <Shield className="w-4 h-4" />
                    <span>Your data is encrypted and secure. We never spam.</span>
                  </div>
                </form>
              </>
            ) : (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg mx-auto mb-6 flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">✓</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight" style={{ fontWeight: 800 }}>
                  WE'LL BE IN TOUCH
                </h3>
                <p className="text-gray-400 font-light text-lg">
                  Check your inbox within 24 hours. Let's build something intelligent together.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
