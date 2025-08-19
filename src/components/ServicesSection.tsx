import { useState, useEffect } from 'react';

const ServicesSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const section = document.getElementById('services');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      title: 'Full Stack Development',
      description: 'Complete web applications from frontend to backend',
      price: 'From $500',
      features: [
        'React/Next.js Frontend',
        'Node.js/Express Backend',
        'Database Integration',
        'API Development',
        'Responsive Design',
        'Performance Optimization'
      ],
      icon: '🌐',
      gradient: 'gradient-primary'
    },
    {
      title: 'Frontend Development',
      description: 'Modern, responsive user interfaces',
      price: 'From $300',
      features: [
        'React Components',
        'Modern CSS/Tailwind',
        'Mobile Responsive',
        'Performance Focused',
        'SEO Optimized',
        'Cross-browser Support'
      ],
      icon: '💻',
      gradient: 'gradient-secondary'
    },
    {
      title: 'Backend Development',
      description: 'Robust server-side solutions',
      price: 'From $400',
      features: [
        'RESTful APIs',
        'Database Design',
        'Authentication',
        'Server Management',
        'Performance Tuning',
        'Security Implementation'
      ],
      icon: '⚙️',
      gradient: 'gradient-primary'
    },
    {
      title: 'Discord Bots',
      description: 'Custom Discord bots with advanced features',
      price: 'From $200',
      features: [
        'Custom Commands',
        'Moderation Systems',
        'Database Integration',
        'Web Dashboard',
        'Music & Games',
        'Advanced Permissions'
      ],
      icon: '🤖',
      gradient: 'gradient-secondary'
    },
    {
      title: 'Garry\'s Mod Development',
      description: 'Custom addons and server modifications',
      price: 'From $150',
      features: [
        'Custom Addons',
        'Server Reskins',
        'Gameplay Modifications',
        'UI Systems',
        'Performance Optimization',
        'Bug Fixes & Updates'
      ],
      icon: '🎮',
      gradient: 'gradient-primary'
    },
    {
      title: 'Mobile Apps',
      description: 'Cross-platform mobile applications',
      price: 'From $800',
      features: [
        'React Native',
        'iOS & Android',
        'Native Performance',
        'Push Notifications',
        'Offline Support',
        'App Store Deployment'
      ],
      icon: '📱',
      gradient: 'gradient-secondary'
    }
  ];

  return (
    <section id="services" className="min-h-screen py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              radial-gradient(circle at 25% 25%, rgba(0, 255, 255, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 75% 75%, rgba(255, 0, 255, 0.1) 0%, transparent 50%)
            `
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-5xl font-mono font-bold gradient-text mb-4">
            Maj Studio Services
          </h2>
          <p className="text-xl text-foreground-muted font-mono mb-6">
            Professional development services at competitive prices
          </p>
          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full"></div>
        </div>

        {/* Studio Info */}
        <div className={`terminal max-w-4xl mx-auto mb-16 ${isVisible ? 'animate-scale-in' : 'opacity-0'}`}>
          <div className="terminal-header">
            <div className="terminal-dot red"></div>
            <div className="terminal-dot yellow"></div>
            <div className="terminal-dot green"></div>
            <span className="text-foreground-muted text-sm font-mono ml-2">
              maj-studio.info
            </span>
          </div>
          <div className="p-6">
            <div className="code-highlight space-y-3">
              <div>
                <span className="keyword">const</span> <span className="variable">majStudio</span> = {`{`}
              </div>
              <div className="ml-4">
                <span className="variable">name</span>: <span className="string">"Maj Studio"</span>,
              </div>
              <div className="ml-4">
                <span className="variable">founder</span>: <span className="string">"M4xyll"</span>,
              </div>
              <div className="ml-4">
                <span className="variable">mission</span>: <span className="string">"Providing high-quality development services at affordable prices"</span>,
              </div>
              <div className="ml-4">
                <span className="variable">established</span>: <span className="string">"2023"</span>,
              </div>
              <div className="ml-4">
                <span className="variable">specialty</span>: <span className="string">"Custom solutions for every budget"</span>
              </div>
              <div>{`};`}</div>
              <div className="mt-4">
                <span className="comment">// Quality code, competitive prices, exceptional service</span>
              </div>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div 
              key={service.title}
              className={`group relative ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient Border Effect */}
              <div className="gradient-border">
                <div className="bg-background-secondary p-6 h-full transition-all duration-300 group-hover:bg-background-tertiary">
                  {/* Service Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-3xl">{service.icon}</div>
                    <div className="text-right">
                      <div className="text-2xl font-mono font-bold text-primary">
                        {service.price}
                      </div>
                    </div>
                  </div>

                  {/* Service Title */}
                  <h3 className="text-xl font-mono font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Service Description */}
                  <p className="text-foreground-muted mb-6 text-sm">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div 
                        key={feature}
                        className="flex items-center text-sm text-foreground-muted"
                      >
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                        {feature}
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <div className="mt-6">
                    <button className="w-full py-3 px-4 bg-transparent border border-primary rounded-lg font-mono font-semibold text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-neon-cyan group-hover:scale-105">
                      Get Quote
                    </button>
                  </div>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-lg pointer-events-none"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className={`text-center mt-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.8s' }}>
          <div className="terminal max-w-2xl mx-auto">
            <div className="terminal-header">
              <div className="terminal-dot red"></div>
              <div className="terminal-dot yellow"></div>
              <div className="terminal-dot green"></div>
              <span className="text-foreground-muted text-sm font-mono ml-2">
                contact.sh
              </span>
            </div>
            <div className="p-6">
              <div className="font-mono text-sm space-y-2 mb-6">
                <div className="text-terminal-green">
                  $ ./start-project.sh
                </div>
                <div className="text-foreground-muted">
                  Ready to bring your ideas to life?
                </div>
                <div className="text-foreground-muted">
                  Let's discuss your project and get started today!
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-6 py-3 bg-gradient-primary rounded-lg font-mono font-semibold text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-neon-cyan">
                  Start Your Project
                </button>
                <button className="px-6 py-3 border border-primary rounded-lg font-mono font-semibold text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:scale-105">
                  Schedule Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;