const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'GitHub', url: '#', icon: '💻' },
    { name: 'Discord', url: '#', icon: '💬' },
    { name: 'LinkedIn', url: '#', icon: '🔗' },
    { name: 'Twitter', url: '#', icon: '🐦' }
  ];

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-background-secondary border-t border-border relative overflow-hidden">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(45deg, rgba(0, 255, 255, 0.1) 25%, transparent 25%),
            linear-gradient(-45deg, rgba(0, 255, 255, 0.1) 25%, transparent 25%)
          `,
          backgroundSize: '20px 20px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 py-12 relative z-10">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-mono font-bold gradient-text mb-4">
              M4xyll
            </h3>
            <p className="text-foreground-muted mb-4 max-w-md">
              Full Stack Developer & Discord Bot Specialist. Building innovative solutions 
              through Maj Studio with a focus on quality and affordability.
            </p>
            
            {/* Terminal Footer */}
            <div className="terminal max-w-md">
              <div className="terminal-header">
                <div className="terminal-dot red"></div>
                <div className="terminal-dot yellow"></div>
                <div className="terminal-dot green"></div>
                <span className="text-foreground-muted text-xs font-mono ml-2">
                  status.sh
                </span>
              </div>
              <div className="p-4">
                <div className="font-mono text-xs space-y-1">
                  <div className="text-terminal-green">
                    $ ./check-availability.sh
                  </div>
                  <div className="text-foreground-muted">
                    Status: <span className="text-terminal-green">Available for projects</span>
                  </div>
                  <div className="text-foreground-muted">
                    Response time: <span className="text-neon-cyan">&lt; 24 hours</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono font-semibold text-foreground mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-foreground-muted hover:text-primary transition-colors duration-300 font-mono text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-mono font-semibold text-foreground mb-4">
              Connect
            </h4>
            <div className="space-y-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className="flex items-center space-x-3 text-foreground-muted hover:text-primary transition-all duration-300 hover:translate-x-1"
                >
                  <span className="text-lg">{social.icon}</span>
                  <span className="font-mono text-sm">{social.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="font-mono text-sm text-foreground-muted mb-4 md:mb-0">
              © {currentYear} M4xyll | Maj Studio. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-4 font-mono text-xs text-foreground-muted">
              <span>Built with</span>
              <div className="flex items-center space-x-1">
                <span className="text-neon-cyan">React</span>
                <span>+</span>
                <span className="text-neon-purple">TypeScript</span>
                <span>+</span>
                <span className="text-neon-green">Tailwind</span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Particles */}
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${20 + i * 15}%`,
              animationDelay: `${i * 1}s`,
              animationDuration: `${8 + i * 2}s`
            }}
          />
        ))}
      </div>
    </footer>
  );
};

export default Footer;