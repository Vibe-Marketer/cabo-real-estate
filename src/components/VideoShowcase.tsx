import { fetchLatestVideos, getChannelUrl } from "@/lib/youtube";
import VideoGrid from "@/components/VideoGrid";

export default async function VideoShowcase() {
  const videos = await fetchLatestVideos(3);
  const channelUrl = getChannelUrl();

  return (
    <section id="videos" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-4">
            Explore Los Cabos
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-navy mb-6 leading-tight">
            Living in Cabo San Lucas
          </h2>
          <div className="w-16 h-px bg-gold mx-auto mb-8" />
          <p className="font-body text-text-light text-base sm:text-lg leading-relaxed">
            Explore Los Cabos through Enrique&apos;s eyes — luxury properties,
            ocean adventures, and the Cabo lifestyle.
          </p>
        </div>

        {/* Client component handles click-to-play */}
        <VideoGrid videos={videos} />

        {/* Subscribe CTA */}
        <div className="mt-16 text-center">
          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gold text-navy font-body font-semibold text-sm tracking-wide uppercase rounded-sm hover:bg-gold-light transition-colors duration-300"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            Subscribe on YouTube
          </a>
        </div>
      </div>
    </section>
  );
}
