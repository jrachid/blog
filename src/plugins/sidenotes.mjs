/** rehypeSidenotes turns GFM footnotes into margin notes placed right after their reference, and drops the footnote list. */
export function rehypeSidenotes() {
	return (tree) => {
		const notes = new Map();
		let footnoteSection = null;
		walk(tree, (node, parent) => {
			if (node.tagName === 'section' && node.properties?.dataFootnotes !== undefined) {
				footnoteSection = { node, parent };
				for (const li of findAll(node, (n) => n.tagName === 'li' && String(n.properties?.id ?? '').startsWith('user-content-fn-'))) {
					notes.set(li.properties.id, inlineContent(li));
				}
			}
		});
		if (!footnoteSection) return;
		const seen = new Set();
		walk(tree, (node, parent) => {
			if (node.tagName !== 'sup' || !parent) return;
			const link = node.children?.find((c) => c.tagName === 'a' && c.properties?.dataFootnoteRef !== undefined);
			if (!link) return;
			const target = String(link.properties.href).replace(/^#/, '');
			const number = textOf(link);
			const id = `note-${number}`;
			const first = !seen.has(id);
			seen.add(id);
			link.properties = { href: `#${id}`, class: 'note-ref', 'aria-describedby': id };
			const note = {
				type: 'element',
				tagName: 'span',
				properties: first ? { className: ['sidenote'], id, role: 'note' } : { className: ['sidenote'], role: 'note' },
				children: [
					{ type: 'element', tagName: 'span', properties: { className: ['sidenote-n'] }, children: [{ type: 'text', value: number }] },
					{ type: 'text', value: ' ' },
					...(notes.get(target) ?? []),
				],
			};
			const index = parent.children.indexOf(node);
			parent.children.splice(index + 1, 0, note);
			return 'skip-next';
		});
		const { node, parent } = footnoteSection;
		parent.children.splice(parent.children.indexOf(node), 1);
		repeatNotesAfterBlocks(tree);
	};
}

/** repeatNotesAfterBlocks copies each block's margin notes after the block, where narrow screens show them instead. */
function repeatNotesAfterBlocks(tree) {
	for (let i = 0; i < tree.children.length; i++) {
		const block = tree.children[i];
		if (block.type !== 'element') continue;
		const inline = findAll(block, (n) => n.properties?.className?.includes?.('sidenote'));
		if (!inline.length) continue;
		const copies = inline.map((note) => ({
			type: 'element',
			tagName: 'p',
			properties: { className: ['sidenote-block'] },
			children: structuredClone(note.children),
		}));
		const aside = { type: 'element', tagName: 'div', properties: { className: ['sidenote-after'] }, children: copies };
		tree.children.splice(i + 1, 0, aside);
		i++;
	}
}

function walk(node, visit) {
	if (!node.children) return;
	for (let i = 0; i < node.children.length; i++) {
		const child = node.children[i];
		if (child.type === 'element' && visit(child, node) === 'skip-next') {
			i++;
			continue;
		}
		walk(child, visit);
	}
}

function findAll(node, test, found = []) {
	for (const child of node.children ?? []) {
		if (child.type === 'element' && test(child)) found.push(child);
		findAll(child, test, found);
	}
	return found;
}

function inlineContent(li) {
	const parts = [];
	for (const block of li.children ?? []) {
		if (block.type !== 'element') continue;
		const children = (block.tagName === 'p' ? block.children : [block]).filter(
			(c) => !(c.type === 'element' && c.properties?.dataFootnoteBackref !== undefined),
		);
		if (parts.length) parts.push({ type: 'text', value: ' ' });
		parts.push(...children);
	}
	while (parts.length && parts.at(-1).type === 'text' && !parts.at(-1).value.trim()) parts.pop();
	return parts;
}

function textOf(node) {
	return node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join('');
}
