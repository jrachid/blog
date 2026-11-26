export const SITE_TITLE = 'Rachid Jeffali';
export const SITE_DESCRIPTION = 'Notes from a software engineer who measures before he claims: Postgres, Python, and the tools in between.';
export const SITE_TAGLINE_BEFORE = 'Things I measured, with the scripts to measure them';
export const SITE_TAGLINE_WORD = 'again';
export const AUTHOR = 'Rachid Jeffali';
export const AUTHOR_URL = 'https://github.com/jrachid';
export const SOURCE_URL = 'https://github.com/jrachid/blog';

export const KINDS = {
	essay: { label: 'Essay', hint: 'a long read with an argument' },
	measure: { label: 'Measure', hint: 'a reproducible experiment, scripts included' },
	note: { label: 'Note', hint: 'a short finding' },
} as const;

export type Kind = keyof typeof KINDS;
