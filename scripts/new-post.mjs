import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';

const KINDS = ['essay', 'measure', 'note'];
const { values, positionals } = parseArgs({
	allowPositionals: true,
	options: { kind: { type: 'string', default: 'essay' }, tags: { type: 'string', default: '' } },
});

const title = positionals.join(' ').trim();
if (!title || !KINDS.includes(values.kind)) {
	console.error('usage: npm run new -- "Post title" [--kind essay|measure|note] [--tags "postgres,python"]');
	process.exit(2);
}

const slug = title
	.normalize('NFKD')
	.replace(/[̀-ͯ]/g, '')
	.toLowerCase()
	.replace(/[^a-z0-9]+/g, '-')
	.replace(/^-|-$/g, '');
const path = `src/content/blog/${slug}.md`;
if (existsSync(path)) {
	console.error(`${path} already exists`);
	process.exit(1);
}

const tags = values.tags.split(',').map((t) => t.trim()).filter(Boolean);
const today = new Date().toISOString().slice(0, 10);
const frontmatter = [
	'---',
	`title: ${JSON.stringify(title)}`,
	'description: ""',
	`pubDate: ${today}`,
	`kind: ${values.kind}`,
	`tags: [${tags.map((t) => JSON.stringify(t)).join(', ')}]`,
	'draft: true',
	'---',
	'',
	'Write here. A claim backed by a measure gets a margin note[^1].',
	'',
	'[^1]: Which script, which version, which data.',
	'',
].join('\n');

mkdirSync('src/content/blog', { recursive: true });
writeFileSync(path, frontmatter);
console.log(`created ${path} (draft: it shows in npm run dev, not on the site, until draft: false)`);
