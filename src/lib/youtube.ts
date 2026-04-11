export interface YouTubeVideo {
  id: string;
  title: string;
  thumbnail: string;
  viewCount?: number;
}

const CHANNEL_ID = "UCSzZvStOfSO8quITmqRJZ8Q"; // Enrique Vazquez Real Estate
const UPLOADS_PLAYLIST_ID = "UUSzZvStOfSO8quITmqRJZ8Q"; // UC → UU = uploads playlist
const CHANNEL_URL = "https://www.youtube.com/@enriquevazquezrealestate";

/**
 * Fetches videos sorted by view count (highest first).
 *
 * Strategy:
 * 1. If YOUTUBE_API_KEY is set → use YouTube Data API v3 to get videos with view counts, sort by most viewed
 * 2. Otherwise → fall back to RSS feed (latest videos, no view data)
 *
 * Revalidates every 6 hours via ISR.
 */
export async function fetchLatestVideos(
  count: number = 3
): Promise<YouTubeVideo[]> {
  const apiKey = process.env.YOUTUBE_API_KEY;

  if (apiKey) {
    try {
      return await fetchViaApi(apiKey, count);
    } catch (error) {
      console.error("YouTube API failed, falling back to RSS:", error);
    }
  }

  try {
    return await fetchViaRss(count);
  } catch (error) {
    console.error("YouTube RSS failed, using fallback:", error);
    return getFallbackVideos();
  }
}

/**
 * YouTube Data API v3 approach — gets uploads, fetches view counts, sorts by most viewed.
 * Cost: ~3 quota units per call (playlistItems.list = 1, videos.list = 1).
 * At 4 calls/day (6h revalidation) = 12 units/day, well within 10K free quota.
 */
async function fetchViaApi(
  apiKey: string,
  count: number
): Promise<YouTubeVideo[]> {
  // Step 1: Get recent uploads (fetch 20 to have a good pool to sort from)
  const playlistUrl = new URL(
    "https://www.googleapis.com/youtube/v3/playlistItems"
  );
  playlistUrl.searchParams.set("part", "snippet");
  playlistUrl.searchParams.set("playlistId", UPLOADS_PLAYLIST_ID);
  playlistUrl.searchParams.set("maxResults", "20");
  playlistUrl.searchParams.set("key", apiKey);

  const playlistRes = await fetch(playlistUrl.toString(), {
    next: { revalidate: 21600 },
  });

  if (!playlistRes.ok) {
    throw new Error(`Playlist API failed: ${playlistRes.status}`);
  }

  const playlistData = await playlistRes.json();
  const items = playlistData.items || [];

  if (items.length === 0) return getFallbackVideos();

  // Extract video IDs
  const videoIds = items
    .map(
      (item: { snippet?: { resourceId?: { videoId?: string } } }) =>
        item.snippet?.resourceId?.videoId
    )
    .filter(Boolean)
    .join(",");

  // Step 2: Get view counts for all videos in one batch call
  const videosUrl = new URL(
    "https://www.googleapis.com/youtube/v3/videos"
  );
  videosUrl.searchParams.set("part", "snippet,statistics");
  videosUrl.searchParams.set("id", videoIds);
  videosUrl.searchParams.set("key", apiKey);

  const videosRes = await fetch(videosUrl.toString(), {
    next: { revalidate: 21600 },
  });

  if (!videosRes.ok) {
    throw new Error(`Videos API failed: ${videosRes.status}`);
  }

  const videosData = await videosRes.json();
  const videos: YouTubeVideo[] = (videosData.items || []).map(
    (item: {
      id: string;
      snippet?: { title?: string };
      statistics?: { viewCount?: string };
    }) => ({
      id: item.id,
      title: item.snippet?.title || "Video",
      thumbnail: `https://img.youtube.com/vi/${item.id}/maxresdefault.jpg`,
      viewCount: parseInt(item.statistics?.viewCount || "0", 10),
    })
  );

  // Step 3: Sort by view count (highest first) and return top N
  videos.sort((a, b) => (b.viewCount || 0) - (a.viewCount || 0));

  return videos.slice(0, count);
}

/**
 * RSS feed fallback — returns latest videos chronologically (no view count data).
 */
async function fetchViaRss(count: number): Promise<YouTubeVideo[]> {
  const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
  const res = await fetch(feedUrl, {
    next: { revalidate: 21600 },
  });

  if (!res.ok) throw new Error(`YouTube feed failed: ${res.status}`);

  const xml = await res.text();
  return parseYouTubeFeed(xml, count);
}

function parseYouTubeFeed(xml: string, count: number): YouTubeVideo[] {
  const videos: YouTubeVideo[] = [];
  const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;
  let match;

  while ((match = entryRegex.exec(xml)) !== null && videos.length < count) {
    const entry = match[1];
    const idMatch = /<yt:videoId>([\w-]+)<\/yt:videoId>/.exec(entry);
    const titleMatch = /<title>([\s\S]*?)<\/title>/.exec(entry);
    const viewsMatch =
      /<media:statistics views="(\d+)"/.exec(entry) ||
      /<media:community>[\s\S]*?<media:statistics views="(\d+)"/.exec(entry);

    if (idMatch && titleMatch) {
      videos.push({
        id: idMatch[1],
        title: decodeXmlEntities(titleMatch[1].trim()),
        thumbnail: `https://img.youtube.com/vi/${idMatch[1]}/maxresdefault.jpg`,
        viewCount: viewsMatch ? parseInt(viewsMatch[1], 10) : undefined,
      });
    }
  }

  // If we got view counts from RSS, sort by views
  if (videos.some((v) => v.viewCount !== undefined)) {
    videos.sort((a, b) => (b.viewCount || 0) - (a.viewCount || 0));
  }

  return videos.length > 0 ? videos : getFallbackVideos();
}

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'");
}

export function getFallbackVideos(): YouTubeVideo[] {
  return [
    {
      id: "6XfMks_pQ0E",
      title: "What Would You Do with $2M in Los Cabos Real Estate?",
      thumbnail: "https://img.youtube.com/vi/6XfMks_pQ0E/maxresdefault.jpg",
    },
    {
      id: "q3hnrkyGxug",
      title: "CABO OCEAN SAFARI | The Wild Side of Cabo",
      thumbnail: "https://img.youtube.com/vi/q3hnrkyGxug/maxresdefault.jpg",
    },
    {
      id: "mjawUpOfBUc",
      title: "Welcome to Oceanside Real Estate Group!",
      thumbnail: "https://img.youtube.com/vi/mjawUpOfBUc/maxresdefault.jpg",
    },
  ];
}

export function getChannelUrl(): string {
  return CHANNEL_URL;
}
