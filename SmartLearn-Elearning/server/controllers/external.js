import axios from "axios";

// Simple in-memory cache
const cache = new Map(); // key -> { data, expiresAt }
const getCacheKey = (q, page, provider) => `${provider || 'all'}|${q || ''}|${page || 1}`;

function setCache(key, data, ttlMs = 10 * 60 * 1000) {
  cache.set(key, { data, expiresAt: Date.now() + ttlMs });
}

function getCache(key) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }
  return entry.data;
}

async function fetchFromYouTube(q, pageToken) {
  try {
    const apiKey = process.env.YT_API_KEY;
    if (!apiKey) return { items: [], nextPageToken: null };

    const params = new URLSearchParams({
      key: apiKey,
      part: "snippet",
      maxResults: "12",
      q: q || "programming course",
      type: "playlist",
    });
    if (pageToken) params.set("pageToken", pageToken);

    const url = `https://www.googleapis.com/youtube/v3/search?${params.toString()}`;
    const { data } = await axios.get(url);
    const items = (data.items || []).map((it) => ({
      id: it.id?.playlistId || it.id?.videoId || it.id,
      title: it.snippet?.title,
      description: it.snippet?.description,
      image: it.snippet?.thumbnails?.medium?.url || it.snippet?.thumbnails?.default?.url,
      provider: "YouTube",
      url: it.id?.playlistId
        ? `https://www.youtube.com/playlist?list=${it.id.playlistId}`
        : `https://www.youtube.com/watch?v=${it.id?.videoId || it.id}`,
      price: 0,
      duration: null,
    }));
    return { items, nextPageToken: data.nextPageToken || null };
  } catch (error) {
    console.error("YouTube API error:", error.message);
    return { items: [], nextPageToken: null };
  }
}

export const getExternalCourses = async (req, res) => {
  try {
    const { q, pageToken, provider } = req.query;
    const key = getCacheKey(q, pageToken || "", provider);
    const cached = getCache(key);
    if (cached) return res.json(cached);

    let results = [];
    let next = null;

    // Currently only YouTube adapter; easily extendable
    if (!provider || provider === "youtube") {
      const yt = await fetchFromYouTube(q, pageToken);
      results = results.concat(yt.items);
      next = yt.nextPageToken;
    }

    const response = { items: results, nextPageToken: next, providers: ["youtube"], query: q || "" };
    setCache(key, response);
    res.json(response);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch external courses" });
  }
};


