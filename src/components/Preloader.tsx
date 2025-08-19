import { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
  const [progress, setProgress] = useState(0);
  const [currentText, setCurrentText] = useState('');
  
  const loadingTexts = [
    'Initializing system...',
    'Loading modules...',
    'Compiling assets...',
    'Connecting to database...',
    'Optimizing performance...',
    'Ready to launch!'
  ];

  useEffect(() => {
    const duration = 4000; // 4 seconds total
    const interval = 50; // Update every 50ms
    const steps = duration / interval;
    const progressIncrement = 100 / steps;

    let currentStep = 0;
    
    const timer = setInterval(() => {
      currentStep++;
      const newProgress = Math.min(currentStep * progressIncrement, 100);
      setProgress(newProgress);
      
      // Update text based on progress
      const textIndex = Math.floor((newProgress / 100) * loadingTexts.length);
      if (textIndex < loadingTexts.length) {
        setCurrentText(loadingTexts[textIndex]);
      }
      
      if (newProgress >= 100) {
        clearInterval(timer);
        setTimeout(onComplete, 500);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      {/* Matrix Background Effect */}
      <div className="matrix-rain">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-neon-green font-mono text-sm opacity-20"
            style={{
              left: `${i * 5}%`,
              animationDelay: `${i * 0.1}s`,
              animation: 'matrix-fall 3s infinite linear'
            }}
          >
            {Array.from({ length: 20 }).map((_, j) => (
              <div key={j} className="block">
                {Math.random() > 0.5 ? '1' : '0'}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center">
        {/* Logo/Brand */}
        <div className="mb-8">
          <h1 className="text-6xl font-mono font-bold gradient-text mb-2">
            M4xyll
          </h1>
          <p className="text-xl text-foreground-muted font-mono">
            Software Engineer
          </p>
        </div>

        {/* Terminal Window */}
        <div className="terminal w-96 mx-auto mb-8">
          <div className="terminal-header">
            <div className="terminal-dot red"></div>
            <div className="terminal-dot yellow"></div>
            <div className="terminal-dot green"></div>
            <span className="text-foreground-muted text-sm font-mono ml-2">
              terminal
            </span>
          </div>
          <div className="p-6">
            <div className="font-mono text-sm space-y-2">
              <div className="text-terminal-green">
                $ npm start
              </div>
              <div className="text-foreground-muted">
                {currentText}
                <span className="animate-blink text-primary">|</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-96 mx-auto">
          <div className="flex justify-between mb-2 font-mono text-sm">
            <span className="text-foreground-muted">Loading</span>
            <span className="text-primary">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <div 
              className="h-full bg-gradient-primary rounded-full transition-all duration-100 ease-out shadow-neon-cyan"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Animated Particles */}
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${20 + i * 10}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${4 + i}s`
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Preloader;