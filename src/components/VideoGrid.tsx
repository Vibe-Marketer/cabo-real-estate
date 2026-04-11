import Image from "next/image";
import type { YouTubeVideo } from "@/lib/youtube";

export default function VideoGrid({ videos }: { videos: YouTubeVideo[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {videos.map((video) => (
        <a
          key={video.id}
          href={`https://www.youtube.com/watch?v=${video.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group block"
        >
          {/* Thumbnail with play button overlay */}
          <div className="relative aspect-video rounded-sm overflow-hidden shadow-lg">
            <Image
              src={video.thumbnail}
              alt={video.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-navy/20 group-hover:bg-navy/30 transition-colors duration-300" />

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/90 text-navy shadow-xl group-hover:bg-gold group-hover:scale-110 transition-all duration-300">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="ml-1"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>

            {/* YouTube badge */}
            <div className="absolute bottom-3 right-3 bg-black/70 px-2 py-0.5 rounded-sm flex items-center gap-1">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="#FF0000"
                aria-hidden="true"
              >
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              <span className="text-white text-xs font-body">Watch on YouTube</span>
            </div>
          </div>

          <h3 className="mt-4 font-body text-sm sm:text-base font-medium text-navy leading-snug group-hover:text-ocean transition-colors duration-300">
            {video.title}
          </h3>
        </a>
      ))}
    </div>
  );
}
