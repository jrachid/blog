const WORDS_PER_MINUTE = 220;

/** remarkReadingTime stores the estimated reading time, in minutes, in the frontmatter as minutesRead. */
export function remarkReadingTime() {
	return (tree, file) => {
		let words = 0;
		const count = (node) => {
			if (node.type === 'text' || node.type === 'inlineCode') words += node.value.split(/\s+/).filter(Boolean).length;
			if (node.type === 'code') words += Math.round(node.value.split(/\s+/).filter(Boolean).length / 3);
			for (const child of node.children ?? []) count(child);
		};
		count(tree);
		file.data.astro.frontmatter.minutesRead = Math.max(1, Math.round(words / WORDS_PER_MINUTE));
	};
}
