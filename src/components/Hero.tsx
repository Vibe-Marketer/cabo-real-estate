import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/hero-bg.jpg"
        alt="Luxury real estate in Los Cabos"
        fill
        priority
        className="object-cover"
        sizes="100vw"
        quality={85}
      />
      {/* Gradient overlays for text readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy/70 via-navy/50 to-navy/70" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,rgba(1,84,120,0.4)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent" />

      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTTAgMGg2MHY2MEgweiIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjMwIiBjeT0iMzAiIHI9IjEiIGZpbGw9IiNmZmYiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjYSkiLz48L3N2Zz4=')]" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Location label */}
        <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-6">
          Los Cabos, Mexico
        </p>

        {/* Gold divider */}
        <div className="w-16 h-px bg-gold mx-auto mb-8" />

        {/* Main heading */}
        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white mb-6 leading-[1.1]">
          Cabo Luxury
          <br />
          Real Estate
        </h1>

        {/* Subtitle */}
        <p className="font-body text-lg sm:text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
          Your Gateway to Luxury Living in Los Cabos
        </p>

        {/* Location tags */}
        <p className="font-body text-sm text-gold-light tracking-wide mb-12">
          Cabo San Lucas{" "}
          <span className="mx-3 text-white/30">|</span>{" "}
          San Jose del Cabo{" "}
          <span className="mx-3 text-white/30">|</span>{" "}
          Tourist Corridor
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#properties"
            className="inline-flex items-center justify-center px-8 py-4 bg-gold text-navy font-body font-semibold text-sm tracking-wide uppercase rounded-sm hover:bg-gold-light transition-colors duration-300 min-w-[220px]"
          >
            Browse Properties
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 border border-white/30 text-white font-body font-semibold text-sm tracking-wide uppercase rounded-sm hover:border-gold hover:text-gold transition-colors duration-300 min-w-[220px]"
          >
            Schedule Consultation
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/50 text-xs tracking-[0.2em] uppercase font-body">
          Scroll
        </span>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-gold/70"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
