import fallback from '../data/posts-fallback.json';

export type Post = { title: string; url: string; date: string; tags: string[]; minutes: number };

const USERNAME = 'kavearhasi_viswanathan';

// Pulls the latest posts from the public dev.to API at build time.
// A daily scheduled build keeps the list fresh; if dev.to can't be reached,
// the saved list is used so the build never fails.
export async function getPosts(): Promise<Post[]> {
  try {
    const res = await fetch(`https://dev.to/api/articles?username=${USERNAME}&per_page=100`, {
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`dev.to ${res.status}`);
    const data = (await res.json()) as any[];
    if (!Array.isArray(data) || data.length === 0) throw new Error('no posts');
    return data.map((a) => ({
      title: a.title,
      url: a.canonical_url || a.url,
      date: (a.published_at || '').slice(0, 10),
      tags: a.tag_list || [],
      minutes: a.reading_time_minutes || 1,
    }));
  } catch (err) {
    console.warn(`[posts] using saved list: ${(err as Error).message}`);
    return fallback as Post[];
  }
}
