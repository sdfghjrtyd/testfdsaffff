import { Linkedin, Twitter, Github } from 'lucide-react';

export function Footer() {
  const links = [
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
    { label: 'Privacy', href: '#privacy' },
    { label: 'Terms', href: '#terms' },
    { label: 'Login', href: '#login' }
  ];

  const socialLinks = [
    { icon: Linkedin, href: '#linkedin', label: 'LinkedIn' },
    { icon: Twitter, href: '#twitter', label: 'Twitter' },
    { icon: Github, href: '#github', label: 'GitHub' }
  ];

  return (
    <footer className="relative py-16 px-6 md:px-12 bg-gradient-to-b from-gray-950 to-black border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="text-2xl font-bold mb-4 tracking-tight">
              trw.ai
            </div>
            <p className="text-gray-500 font-light text-sm leading-relaxed">
              AI automation agency building intelligent workflows for the future.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
              Navigate
            </h3>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-500 hover:text-cyan-400 text-sm font-light transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
              Connect
            </h3>
            <div className="flex gap-4 mb-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 border border-white/10 rounded-lg flex items-center justify-center text-gray-500 hover:text-cyan-400 hover:border-cyan-400/30 transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            <p className="text-gray-600 text-xs font-light">
              TRW.AI
              <br />
              86 SHEHE BOUCTBOUL BL 36 SEPTIMAL
              <br />
              01234
            </p>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 space-y-2">
          <p className="text-gray-600 text-xs font-light text-center md:text-left tracking-wide">
            © trw.ai 2025. ALL RIGHTS RESERVED. TRW.AI, 86 SHEHE BOUCTBOUL BL 36 SEPTIMAL, 01234
          </p>
          <p className="text-gray-700 text-xs font-light text-center md:text-left">
            Powered by synthetic cognition.
          </p>
        </div>
      </div>
    </footer>
  );
}
