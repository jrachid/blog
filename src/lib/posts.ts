import { type CollectionEntry, getCollection } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** getPosts returns the posts newest first; drafts show in `npm run dev` only, never in a build. */
export async function getPosts(): Promise<Post[]> {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function url(path = ''): string {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	const clean = path.replace(/^\/+/, '');
	return clean ? `${base}/${clean}${clean.endsWith('/') || clean.includes('.') ? '' : '/'}` : `${base}/`;
}

export function postUrl(post: Post): string {
	return url(post.id);
}

export function tagUrl(tag: string): string {
	return url(`tags/${slugify(tag)}`);
}

export function slugify(text: string): string {
	return text
		.normalize('NFKD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

export function formatDate(date: Date): string {
	return date.toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: '2-digit', timeZone: 'UTC' });
}

export function isoDate(date: Date): string {
	return date.toISOString().slice(0, 10);
}
