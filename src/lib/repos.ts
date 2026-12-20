import { SITE } from '../config';

// Public, non-fork, non-archived repos for SITE.githubUsername. Empty list if the call fails.
export async function getRepos(): Promise<any[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${SITE.githubUsername}/repos?per_page=100&sort=pushed&type=owner`,
      { headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'personal-site' } },
    );
    if (!res.ok) return [];
    const all = await res.json();
    return all.filter((r: any) => !r.fork && !r.archived);
  } catch {
    return [];
  }
}
