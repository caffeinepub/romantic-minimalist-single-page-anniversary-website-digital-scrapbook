export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
      {/* Subtle paper texture background */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'url(/assets/generated/paper-texture.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-burgundy mb-8 leading-tight">
          It Was Always You
        </h1>
        <p className="font-sans text-lg md:text-xl lg:text-2xl text-dusty-rose max-w-2xl mx-auto leading-relaxed">
          From the halls of 12th grade to the journey that brought us back together—
          our story was written in the stars, waiting for the perfect moment to unfold.
        </p>
      </div>
    </section>
  );
}
