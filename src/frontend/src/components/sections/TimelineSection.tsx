const timelineEvents = [
  { date: 'Dec 28', label: 'Our First Kiss', description: 'The moment everything changed' },
  { date: 'Jan 9', label: '', description: 'A beautiful memory' },
  { date: 'Jan 18', label: 'When we made it official', description: 'The day we chose forever' },
  { date: 'Jan 24', label: '', description: 'Another cherished moment' },
  { date: 'Jan 26', label: '', description: 'A day to remember' },
  { date: 'Feb 8', label: '', description: 'Our latest milestone' },
];

export default function TimelineSection() {
  return (
    <section className="relative py-24 px-6 bg-cream-light">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-serif text-5xl md:text-6xl text-burgundy text-center mb-20">
          Our Moments
        </h2>
        
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-dusty-rose/30 transform -translate-x-1/2" />
          
          <div className="space-y-16">
            {timelineEvents.map((event, index) => (
              <div
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                {/* Content card */}
                <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-12' : 'text-left pl-12'}`}>
                  <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-scrapbook border border-dusty-rose/20">
                    <h3 className="font-serif text-2xl text-burgundy mb-2">
                      {event.date}
                    </h3>
                    {event.label && (
                      <p className="font-sans text-dusty-rose font-medium mb-1">
                        {event.label}
                      </p>
                    )}
                    <p className="font-sans text-sm text-burgundy/70">
                      {event.description}
                    </p>
                  </div>
                </div>
                
                {/* Center dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-burgundy rounded-full border-4 border-cream-light z-10" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
