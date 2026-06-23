function Hero() {
  return (
    <section className="relative h-screen overflow-hidden bg-black">
      
      <div className="absolute inset-0 z-0">
        <img
          src="/img/hero1.png"
          alt="iPhone 17 Pro"
          className="w-full h-full object-cover opacity-90"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/75"></div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2.5"
          stroke="currentColor"
          className="w-8 h-8 text-white"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 13.5L12 21m0 0L4.5 13.5M12 21V3"
          />
        </svg>
      </div>

    </section>
  );
}

export default Hero;