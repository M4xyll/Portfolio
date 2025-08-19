import { useState, useEffect } from 'react';

const ContactSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const section = document.getElementById('contact');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const contactMethods = [
    {
      icon: '📧',
      label: 'Email',
      value: 'm4xyll@majstudio.dev',
      color: 'neon-cyan'
    },
    {
      icon: '💬',
      label: 'Discord',
      value: 'M4xyll#0001',
      color: 'neon-purple'
    },
    {
      icon: '🌐',
      label: 'Website',
      value: 'majstudio.dev',
      color: 'neon-green'
    },
    {
      icon: '⚡',
      label: 'Response Time',
      value: '< 24 hours',
      color: 'neon-pink'
    }
  ];

  const services = [
    'Full Stack Development',
    'Frontend Development',
    'Backend Development',
    'Discord Bots',
    'Garry\'s Mod Development',
    'Mobile Apps',
    'Other'
  ];

  return (
    <section id="contact" className="min-h-screen py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(45deg, rgba(0, 255, 255, 0.1) 25%, transparent 25%),
              linear-gradient(-45deg, rgba(0, 255, 255, 0.1) 25%, transparent 25%),
              linear-gradient(45deg, transparent 75%, rgba(255, 0, 255, 0.1) 75%),
              linear-gradient(-45deg, transparent 75%, rgba(255, 0, 255, 0.1) 75%)
            `,
            backgroundSize: '30px 30px',
            backgroundPosition: '0 0, 0 15px, 15px -15px, -15px 0px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-5xl font-mono font-bold gradient-text mb-4">
            Let's Build Something Amazing
          </h2>
          <p className="text-xl text-foreground-muted font-mono mb-6">
            Ready to start your project? Get in touch!
          </p>
          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - Contact Info */}
          <div className={`space-y-8 ${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`}>
            {/* Contact Methods */}
            <div className="terminal">
              <div className="terminal-header">
                <div className="terminal-dot red"></div>
                <div className="terminal-dot yellow"></div>
                <div className="terminal-dot green"></div>
                <span className="text-foreground-muted text-sm font-mono ml-2">
                  contact-info.json
                </span>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {contactMethods.map((method, index) => (
                    <div 
                      key={method.label}
                      className={`flex items-center space-x-4 p-4 bg-background-tertiary rounded-lg border border-border hover:border-primary transition-all duration-300 hover:scale-105 ${
                        isVisible ? 'animate-scale-in' : 'opacity-0'
                      }`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="text-2xl">{method.icon}</div>
                      <div>
                        <div className="font-mono font-semibold text-foreground">
                          {method.label}
                        </div>
                        <div 
                          className="font-mono text-sm"
                          style={{ color: `hsl(var(--${method.color}))` }}
                        >
                          {method.value}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="terminal">
              <div className="terminal-header">
                <div className="terminal-dot red"></div>
                <div className="terminal-dot yellow"></div>
                <div className="terminal-dot green"></div>
                <span className="text-foreground-muted text-sm font-mono ml-2">
                  availability.md
                </span>
              </div>
              <div className="p-6">
                <div className="font-mono text-sm space-y-4">
                  <div>
                    <span className="text-primary"># </span>
                    <span className="text-foreground">Current Availability</span>
                  </div>
                  <div className="text-foreground-muted">
                    ✅ <span className="text-terminal-green">Available for new projects</span>
                  </div>
                  <div className="text-foreground-muted">
                    ⚡ <span className="text-neon-cyan">Quick response time</span>
                  </div>
                  <div className="text-foreground-muted">
                    🚀 <span className="text-neon-purple">Fast project delivery</span>
                  </div>
                  <div className="text-foreground-muted">
                    💰 <span className="text-neon-green">Competitive pricing</span>
                  </div>
                  
                  <div className="mt-6">
                    <span className="text-primary">## </span>
                    <span className="text-foreground">What to expect</span>
                  </div>
                  <div className="text-foreground-muted text-xs space-y-2">
                    <div>• Initial consultation within 24 hours</div>
                    <div>• Detailed project proposal with timeline</div>
                    <div>• Regular updates throughout development</div>
                    <div>• Post-launch support and maintenance</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className={`${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <div className="terminal">
              <div className="terminal-header">
                <div className="terminal-dot red"></div>
                <div className="terminal-dot yellow"></div>
                <div className="terminal-dot green"></div>
                <span className="text-foreground-muted text-sm font-mono ml-2">
                  project-request.form
                </span>
              </div>
              <div className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <label className="block font-mono text-sm font-medium text-foreground mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-background-tertiary border border-border rounded-lg font-mono text-foreground placeholder-foreground-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300"
                      placeholder="Your name"
                    />
                  </div>

                  {/* Email Field */}
                  <div>
                    <label className="block font-mono text-sm font-medium text-foreground mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-background-tertiary border border-border rounded-lg font-mono text-foreground placeholder-foreground-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  {/* Service Field */}
                  <div>
                    <label className="block font-mono text-sm font-medium text-foreground mb-2">
                      Service Interest
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-background-tertiary border border-border rounded-lg font-mono text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300"
                    >
                      <option value="">Select a service...</option>
                      {services.map(service => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label className="block font-mono text-sm font-medium text-foreground mb-2">
                      Project Details *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-background-tertiary border border-border rounded-lg font-mono text-foreground placeholder-foreground-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 resize-none"
                      placeholder="Tell me about your project ideas, requirements, timeline, and budget..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-primary rounded-lg font-mono font-semibold text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-neon-cyan group relative overflow-hidden"
                  >
                    <span className="relative z-10">Send Project Request</span>
                    <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  </button>
                </form>

                {/* Form Footer */}
                <div className="mt-6 p-4 bg-background-secondary rounded-lg border border-border">
                  <div className="font-mono text-xs text-foreground-muted space-y-1">
                    <div>🔒 Your information is secure and will never be shared</div>
                    <div>⚡ Typical response time: 2-24 hours</div>
                    <div>💬 Prefer Discord? Feel free to DM me directly!</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;