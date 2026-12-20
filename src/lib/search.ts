import { PROJECT_TAGS } from '../config';

// Search terms for a repo: GitHub language, GitHub topics and our PROJECT_TAGS. Names and descriptions are not searched.
export function repoSearchText(repo: any): string {
  const terms = [repo.language, ...(repo.topics ?? []), ...(PROJECT_TAGS[repo.name] ?? [])];
  return terms.filter(Boolean).join(' ').toLowerCase();
}

// Search terms for a post: its tags and title.
export function postSearchText(post: { title: string; tags?: string[] }): string {
  return [...(post.tags ?? []), post.title].join(' ').toLowerCase();
}
