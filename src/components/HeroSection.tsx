import { useEffect, useState } from 'react';
import discordProfile from '@/assets/discord-profile.png';

const HeroSection = () => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const fullText = "Full Stack Developer & Discord Bot Specialist";

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + fullText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  const skills = [
    'React & Next.js',
    'Node.js & Express',
    'Discord.js',
    'Garry\'s Mod Lua',
    'TypeScript',
    'Server Management'
  ];

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        {/* Floating Particles */}
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${4 + Math.random() * 4}s`
            }}
          />
        ))}
        
        {/* Grid Background */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      <div className="relative z-10 text-center max-w-6xl mx-auto px-4">
        {/* Profile & Main Heading */}
        <div className="mb-8">
          {/* Discord Avatar */}
          <div className="flex justify-center mb-6">
            <div className="relative group">
              <img 
                src={discordProfile} 
                alt="M4xyll Discord Profile" 
                className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-primary shadow-neon-cyan transition-all duration-300 group-hover:scale-110 group-hover:shadow-neon-cyan-lg"
              />
              <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-mono font-bold mb-4">
            <span className="glitch gradient-text" data-text="M4xyll">
              M4xyll
            </span>
          </h1>
          
          {/* Animated Subtitle */}
          <div className="h-16 flex items-center justify-center">
            <p className="text-2xl md:text-3xl font-mono text-foreground-muted">
              {displayedText}
              <span className="animate-blink text-primary">|</span>
            </p>
          </div>
        </div>

        {/* Code Block Effect */}
        <div className="terminal max-w-2xl mx-auto mb-12 animate-fade-in-up">
          <div className="terminal-header">
            <div className="terminal-dot red"></div>
            <div className="terminal-dot yellow"></div>
            <div className="terminal-dot green"></div>
            <span className="text-foreground-muted text-sm font-mono ml-2">
              developer.js
            </span>
          </div>
          <div className="p-6 text-left">
            <div className="code-highlight space-y-2">
              <div>
                <span className="keyword">const</span> <span className="variable">developer</span> = {`{`}
              </div>
              <div className="ml-4">
                <span className="variable">name</span>: <span className="string">"M4xyll"</span>,
              </div>
              <div className="ml-4">
                <span className="variable">role</span>: <span className="string">"Full Stack Developer"</span>,
              </div>
              <div className="ml-4">
                <span className="variable">specialties</span>: [
              </div>
              {skills.map((skill, index) => (
                <div key={skill} className="ml-8">
                  <span className="string">"{skill}"</span>{index < skills.length - 1 ? ',' : ''}
                </div>
              ))}
              <div className="ml-4">],</div>
              <div className="ml-4">
                <span className="variable">passion</span>: <span className="string">"Building innovative solutions"</span>
              </div>
              <div>{`};`}</div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={() => scrollToSection('services')}
            className="group relative px-8 py-4 bg-gradient-primary rounded-lg font-mono font-semibold text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-neon-cyan"
          >
            <span className="relative z-10">View My Work</span>
            <div className="absolute inset-0 bg-gradient-primary rounded-lg blur opacity-60 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
          
          <button 
            onClick={() => scrollToSection('contact')}
            className="group px-8 py-4 border border-primary rounded-lg font-mono font-semibold text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:scale-105 hover:shadow-neon-cyan"
          >
            Contact Me
          </button>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;