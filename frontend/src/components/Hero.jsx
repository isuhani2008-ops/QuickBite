
function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[650px] items-center overflow-hidden bg-[#30231d]"
    >
      <img
        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1800"
        alt="Beautifully presented food"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#201510]/95 via-[#30231d]/75 to-[#30231d]/20" />

      <div className="relative mx-auto w-full max-w-7xl px-6 py-28 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-orange-300">
            A little taste of happiness
          </p>

          <h1 className="mt-7 text-5xl font-black leading-[1.12] tracking-tight text-white sm:text-6xl md:text-7xl">
            Every Bite
            <br />
            <span className="font-serif font-medium italic text-orange-300">
              Tells a Story.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-white/75 md:text-lg">
            Discover delightful flavours, freshly prepared favourites and
            delicious moments at your campus canteen.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#menu"
              className="rounded-full bg-[#b95732] px-8 py-4 text-sm font-bold text-white shadow-xl transition hover:-translate-y-1 hover:bg-[#d16a40]"
            >
              Explore the Menu ↗
            </a>
            <a
              href="#about"
              className="rounded-full border border-white/60 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#30231d]"
            >
              Discover Our Story
            </a>
          </div>

          <div className="mt-16 flex flex-wrap gap-10 border-t border-white/20 pt-7">
            <div>
              <p className="font-serif text-3xl italic text-orange-300">Fresh</p>
              <p className="mt-1 text-xs tracking-wide text-white/65">Made with care</p>
            </div>
            <div>
              <p className="font-serif text-3xl italic text-orange-300">Tasty</p>
              <p className="mt-1 text-xs tracking-wide text-white/65">Full of flavour</p>
            </div>
            <div>
              <p className="font-serif text-3xl italic text-orange-300">Quick</p>
              <p className="mt-1 text-xs tracking-wide text-white/65">Easy ordering</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
