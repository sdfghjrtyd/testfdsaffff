import { useState } from 'react';
import { X } from 'lucide-react';

interface EmailModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EmailModal({ isOpen, onClose }: EmailModalProps) {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsSuccess(true);
    setIsSubmitting(false);

    setTimeout(() => {
      setEmail('');
      setIsSuccess(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-black/80 backdrop-blur-xl border border-cyan-500/20 rounded-xl p-8 max-w-md w-full shadow-2xl shadow-cyan-500/10 font-['Syne']">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-cyan-400 transition-colors duration-300"
        >
          <X size={24} />
        </button>

        {!isSuccess ? (
          <>
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-white tracking-tight" style={{ fontWeight: 800 }}>
              JOIN THE
              <br />
              INNER CIRCLE
            </h2>
            <p className="text-sm md:text-base text-gray-400 mb-8 font-light leading-relaxed">
              Get early access to the future of AI automation.
            </p>

            <form onSubmit={handleSubmit}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="w-full bg-white/5 border border-cyan-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/60 focus:bg-white/10 transition-all duration-300 mb-6 text-sm"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-cyan-500/40 via-purple-500/40 to-magenta-500/40 hover:from-cyan-500/60 hover:via-purple-500/60 hover:to-magenta-500/60 border border-cyan-400/50 text-white font-bold py-3 rounded-lg uppercase tracking-wider transition-all duration-300 disabled:opacity-50 text-sm"
              >
                {isSubmitting ? 'SUBMITTING...' : 'REQUEST ACCESS'}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
              <span className="text-3xl font-bold text-white">✓</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-tight" style={{ fontWeight: 800 }}>
              WELCOME ABOARD
            </h3>
            <p className="text-gray-400 text-sm font-light">
              You're on the list. The future awaits.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
