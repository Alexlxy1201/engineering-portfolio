[← Case index](../README.md) &nbsp; / &nbsp; [Interactive replay ↗](https://alexlxy1201.github.io/engineering-portfolio/leads.html#demo)

# 01 · Creator operations

**When should the dashboard refresh its totals?** &nbsp; · &nbsp; FastAPI · SQLAlchemy

A team reviews creator profiles from several sources. A cached count keeps the dashboard fast, but the next read after an import needs to reflect the write. A cancelled import should leave the original count intact.

## My contribution

- I led the platform architecture and built the ingestion and review workflow, from normalizing and merging profiles to recommending creators for follow-up.
- I coupled invalidation of affected summaries to the database transaction. I also refreshed objects already held by the session and tested expiry, rollback and unrelated metrics.

## Architecture

![Creator operations](../assets/leads.svg)

Profile intake writes observations. A write marks the corresponding summary stale inside the transaction. The dashboard can reuse a valid snapshot or rebuild it from committed data.

## Recorded run

The snapshot service ran against isolated SQLite storage. The count is a test aggregate over synthetic observations. External collection and email were disabled.

| Step | Observed behavior | Readout |
|---|---|---|
| 1. Read the baseline | One synthetic observation is stored and its count is cached. | Visible rows **1** · Cache state **Valid** · Fresh count **1** |
| 2. Stage a write | The transaction sees two rows. A fresh lookup stops returning the old count. | Visible rows **2** · Cache state **Stale** · Fresh count **—** |
| 3. Roll back | The second row disappears. The original count becomes valid again without a recount. | Visible rows **1** · Cache state **Valid** · Fresh count **1** |
| 4. Commit a new row | A different write commits. The previous snapshot stays stale until the next read. | Visible rows **2** · Cache state **Stale** · Fresh count **—** |
| 5. Refresh the summary | A fresh read rebuilds the summary. The cache and the two stored rows now agree. | Visible rows **2** · Cache state **Valid** · Fresh count **2** |

[Sanitized run data · JSON](../traces/leads.json)
