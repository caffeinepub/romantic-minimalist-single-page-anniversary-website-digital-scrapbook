export default function DeepConnectionSection() {
  return (
    <section className="relative py-24 px-6 bg-dusty-rose/10">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-5xl md:text-6xl text-burgundy text-center mb-16">
          Deep Connection
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Photo placeholder with frame */}
          <div className="relative">
            <div className="relative bg-white p-4 rounded-lg shadow-scrapbook border border-dusty-rose/20">
              <div className="aspect-[3/4] bg-gradient-to-br from-dusty-rose/20 to-burgundy/10 rounded flex items-center justify-center overflow-hidden">
                <img
                  src="/assets/generated/polaroid-frame.dim_900x1200.png"
                  alt="Our photo"
                  className="w-full h-full object-cover opacity-40"
                />
              </div>
              <p className="font-serif text-center text-burgundy mt-3 text-sm italic">
                A moment frozen in time
              </p>
            </div>
          </div>
          
          {/* Text content */}
          <div className="space-y-6">
            <p className="font-sans text-lg text-burgundy/90 leading-relaxed">
              We were two people who barely knew each other, passing in the hallways with 
              nothing more than a glance. Life had different plans for us then, different 
              paths to walk before we could truly find each other.
            </p>
            <p className="font-sans text-lg text-burgundy/90 leading-relaxed">
              But fate has a funny way of bringing souls together. When we reconnected, 
              it was as if no time had passed at all. The connection was instant, 
              undeniable, and deeper than anything either of us had ever known.
            </p>
            <p className="font-sans text-lg text-burgundy/90 leading-relaxed">
              Now, we are inseparable soulmates—two hearts that found their way home to 
              each other. Every moment together feels like a gift, a reminder that the 
              best things in life are worth waiting for.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
