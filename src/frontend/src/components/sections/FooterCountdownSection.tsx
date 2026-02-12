import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { NEXT_BIG_DATE } from '../../config/anniversary';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateTimeRemaining(targetDate: Date): TimeRemaining {
  const now = new Date().getTime();
  const target = targetDate.getTime();
  const difference = target - now;

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((difference % (1000 * 60)) / 1000),
    isPast: false,
  };
}

export default function FooterCountdownSection() {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>(
    calculateTimeRemaining(NEXT_BIG_DATE)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeRemaining(calculateTimeRemaining(NEXT_BIG_DATE));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'anniversary-app'
  );

  return (
    <footer className="relative py-16 px-6 bg-burgundy text-cream">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-4xl md:text-5xl mb-8">
          Counting Down to Our Next Adventure
        </h2>
        
        {timeRemaining.isPast ? (
          <div className="mb-12">
            <p className="font-sans text-2xl text-dusty-rose">
              The moment has arrived! 🎉
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-2xl mx-auto">
            <div className="bg-cream/10 backdrop-blur-sm p-6 rounded-lg border border-cream/20">
              <div className="font-serif text-4xl md:text-5xl text-cream mb-2">
                {timeRemaining.days}
              </div>
              <div className="font-sans text-sm text-dusty-rose uppercase tracking-wider">
                Days
              </div>
            </div>
            <div className="bg-cream/10 backdrop-blur-sm p-6 rounded-lg border border-cream/20">
              <div className="font-serif text-4xl md:text-5xl text-cream mb-2">
                {timeRemaining.hours}
              </div>
              <div className="font-sans text-sm text-dusty-rose uppercase tracking-wider">
                Hours
              </div>
            </div>
            <div className="bg-cream/10 backdrop-blur-sm p-6 rounded-lg border border-cream/20">
              <div className="font-serif text-4xl md:text-5xl text-cream mb-2">
                {timeRemaining.minutes}
              </div>
              <div className="font-sans text-sm text-dusty-rose uppercase tracking-wider">
                Minutes
              </div>
            </div>
            <div className="bg-cream/10 backdrop-blur-sm p-6 rounded-lg border border-cream/20">
              <div className="font-serif text-4xl md:text-5xl text-cream mb-2">
                {timeRemaining.seconds}
              </div>
              <div className="font-sans text-sm text-dusty-rose uppercase tracking-wider">
                Seconds
              </div>
            </div>
          </div>
        )}
        
        <div className="border-t border-cream/20 pt-8 mt-8">
          <p className="font-sans text-sm text-cream/80 flex items-center justify-center gap-2">
            © {currentYear} • Built with <Heart className="w-4 h-4 text-dusty-rose fill-dusty-rose" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-dusty-rose hover:text-cream transition-colors underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
