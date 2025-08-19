import { useState, useEffect } from 'react';

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const section = document.getElementById('about');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const skills = [
    { name: 'React & Next.js', level: 95, color: 'neon-cyan' },
    { name: 'Node.js & Express', level: 90, color: 'neon-green' },
    { name: 'Discord.js', level: 98, color: 'neon-purple' },
    { name: 'TypeScript', level: 88, color: 'neon-blue' },
    { name: 'Garry\'s Mod Lua', level: 92, color: 'neon-pink' },
    { name: 'Server Management', level: 85, color: 'neon-cyan' }
  ];

  const experiences = [
    {
      title: 'Full Stack Development',
      description: 'Building modern web applications with React, Node.js, and cutting-edge technologies.',
      icon: '🌐'
    },
    {
      title: 'Discord Bot Development',
      description: 'Creating sophisticated Discord bots with advanced features and integrations.',
      icon: '🤖'
    },
    {
      title: 'Garry\'s Mod Development',
      description: 'Developing custom addons and server modifications for enhanced gameplay.',
      icon: '🎮'
    },
    {
      title: 'Server Management',
      description: 'Managing and optimizing server infrastructure for maximum performance.',
      icon: '⚡'
    }
  ];

  return (
    <section id="about" className="min-h-screen py-20 relative overflow-hidden">
      {/* Background Grid */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-5xl font-mono font-bold gradient-text mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - About Text */}
          <div className={`space-y-6 ${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`}>
            <div className="terminal">
              <div className="terminal-header">
                <div className="terminal-dot red"></div>
                <div className="terminal-dot yellow"></div>
                <div className="terminal-dot green"></div>
                <span className="text-foreground-muted text-sm font-mono ml-2">
                  about.md
                </span>
              </div>
              <div className="p-6">
                <div className="font-mono text-sm space-y-4">
                  <div>
                    <span className="text-primary"># </span>
                    <span className="text-foreground">Welcome to my digital workspace</span>
                  </div>
                  <div className="text-foreground-muted">
                    I'm M4xyll, a passionate software engineer who transforms ideas into digital reality. 
                    With expertise spanning full-stack development, Discord bot creation, and Garry's Mod 
                    development, I bring creativity and technical excellence to every project.
                  </div>
                  <div>
                    <span className="text-primary">## </span>
                    <span className="text-foreground">My Journey</span>
                  </div>
                  <div className="text-foreground-muted">
                    Started as a curious developer exploring different technologies, I've evolved into 
                    a versatile engineer comfortable with modern web frameworks, game development, 
                    and server management. Each project teaches me something new, and I love sharing 
                    that knowledge with the community.
                  </div>
                  <div>
                    <span className="text-primary">## </span>
                    <span className="text-foreground">What drives me</span>
                  </div>
                  <div className="text-foreground-muted">
                    The thrill of solving complex problems and creating solutions that make a difference. 
                    Whether it's building a sleek web application or developing a game-changing Discord bot, 
                    I'm always pushing the boundaries of what's possible.
                  </div>
                </div>
              </div>
            </div>

            {/* Experience Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {experiences.map((exp, index) => (
                <div 
                  key={exp.title}
                  className={`group p-4 bg-background-secondary border border-border rounded-lg hover:border-primary transition-all duration-300 hover:shadow-neon-cyan hover:scale-105 ${
                    isVisible ? 'animate-scale-in' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-2xl mb-2">{exp.icon}</div>
                  <h3 className="font-mono font-semibold text-primary mb-2">{exp.title}</h3>
                  <p className="text-sm text-foreground-muted">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Skills */}
          <div className={`${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <div className="terminal">
              <div className="terminal-header">
                <div className="terminal-dot red"></div>
                <div className="terminal-dot yellow"></div>
                <div className="terminal-dot green"></div>
                <span className="text-foreground-muted text-sm font-mono ml-2">
                  skills.json
                </span>
              </div>
              <div className="p-6">
                <div className="space-y-6">
                  <div className="font-mono text-sm">
                    <span className="text-primary">{`{`}</span>
                  </div>
                  
                  {skills.map((skill, index) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between items-center font-mono text-sm">
                        <span className="text-foreground">"{skill.name}"</span>
                        <span className="text-primary">{skill.level}%</span>
                      </div>
                      
                      <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-1000 ease-out ${
                            isVisible ? '' : 'w-0'
                          }`}
                          style={{
                            width: isVisible ? `${skill.level}%` : '0%',
                            background: `hsl(var(--${skill.color}))`,
                            boxShadow: `0 0 10px hsl(var(--${skill.color}) / 0.5)`,
                            transitionDelay: `${index * 0.1}s`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                  
                  <div className="font-mono text-sm">
                    <span className="text-primary">{`}`}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              {[
                { label: 'Projects Completed', value: '50+', color: 'neon-cyan' },
                { label: 'Discord Bots', value: '25+', color: 'neon-purple' },
                { label: 'Years Experience', value: '5+', color: 'neon-green' },
                { label: 'Happy Clients', value: '100+', color: 'neon-pink' }
              ].map((stat, index) => (
                <div 
                  key={stat.label}
                  className={`text-center p-4 bg-background-secondary border border-border rounded-lg hover:border-primary transition-all duration-300 ${
                    isVisible ? 'animate-scale-in' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                >
                  <div 
                    className="text-3xl font-mono font-bold mb-1"
                    style={{ color: `hsl(var(--${stat.color}))` }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs text-foreground-muted font-mono">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;