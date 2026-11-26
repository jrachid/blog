---
title: "Writing guide"
description: "Everything a post on this blog can use, in one page: margin notes, code, terminal output, measurement tables. Kept as a draft, so it only shows in npm run dev."
pubDate: 2026-11-26
kind: measure
tags: ["meta", "howto"]
draft: true
---

A claim backed by a measure gets a margin note, written as a plain Markdown footnote[^script]. On a wide screen the note stands in the margin, level with its reference; on a phone it folds under the paragraph. A note can hold `code` and [links](https://github.com/jrachid/plancliff)[^version].

## A section

Paragraphs stay around 70 characters wide. **Bold** marks the one phrase a hurried reader should catch; *italics* mark a term on first use.

> A quotation, for what someone else said, with the source in a margin note[^quote].

### Code

```python
with conn.transaction():
    conn.execute("SET LOCAL plan_cache_mode = force_custom_plan")
    rows = conn.execute("select id from jobs where status = %s order by created_at limit 10", ("pending",)).fetchall()
```

```sql
select id from jobs where status = $1 order by created_at limit 10;
```

### Terminal output

```console
$ plancliff scan postgresql://localhost/app_copy --stats-from postgresql://readonly@prod/app
 CLIFF      945.8×  generic     48.24 ms, custom     0.05 ms  SELECT store, object_type, object_id, relation, _user, user_…
         confirmed: Postgres switched to the generic plan at prepared call 6 (15/20 generic); calls 2-5 0.47 ms, calls 7-20 40.78 ms
```

### A measurement table

Right-aligned columns are set in the mono, with aligned digits.

| Query | Before the switch | After | Fixed |
| --- | ---: | ---: | ---: |
| Job queue | 0.32 ms | 94.97 ms | 0.37 ms |
| OpenFGA #3444 | 0.34 ms | 32.57 ms | 0.36 ms |
| Temporal #12791 | 0.28 ms | 249.44 ms | 0.27 ms |

- A list item.
- Another one, long enough to wrap onto a second line so the hanging indent can be checked on a narrow screen.

1. A numbered step.
2. The next step.

---

To publish: set `draft: false`, commit, push.

[^script]: `labo/openfga/reproduire.py`, run on PostgreSQL 17.11 with psycopg 3.3.9 and default settings.
[^version]: Every note should answer three questions: which script, which version, which data.
[^quote]: Laurenz Albe, pgsql-bugs, BUG #19076, October 2025.
