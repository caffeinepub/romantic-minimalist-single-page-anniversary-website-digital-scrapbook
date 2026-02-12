export default function GallerySection() {
  // Placeholder images using the polaroid frame
  const galleryImages = Array.from({ length: 9 }, (_, i) => ({
    id: i + 1,
    src: '/assets/generated/polaroid-frame.dim_900x1200.png',
    alt: `Memory ${i + 1}`,
  }));

  return (
    <section className="relative py-24 px-6 bg-cream">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-serif text-5xl md:text-6xl text-burgundy text-center mb-16">
          Our Gallery
        </h2>
        
        {/* Masonry-style grid using CSS columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className="break-inside-avoid mb-6"
            >
              <div className="bg-white p-3 rounded-lg shadow-scrapbook border border-dusty-rose/20 hover:shadow-scrapbook-hover transition-shadow duration-300">
                <div className="relative overflow-hidden rounded">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-auto object-cover opacity-50"
                    style={{
                      aspectRatio: index % 3 === 0 ? '3/4' : index % 3 === 1 ? '4/3' : '1/1',
                    }}
                  />
                </div>
                <p className="font-serif text-center text-burgundy/70 mt-2 text-xs italic">
                  Memory #{image.id}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
