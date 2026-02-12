export default function ValentineMessageSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 sm:p-12 shadow-scrapbook border border-valentine-pink/20">
          {/* Decorative corner hearts */}
          <div className="absolute -top-3 -right-3 text-valentine-rose text-4xl">💕</div>
          <div className="absolute -bottom-3 -left-3 text-valentine-pink text-3xl">💝</div>
          
          <div className="text-center space-y-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-valentine-red">
              Happy Valentine's Day, my Bee 🐝
            </h2>
            <p className="font-sans text-lg sm:text-xl text-burgundy/80 leading-relaxed">
              Every moment with you is sweeter than honey
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
