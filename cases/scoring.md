[← Case index](../README.md) &nbsp; / &nbsp; [Interactive replay ↗](https://alexlxy1201.github.io/engineering-portfolio/scoring.html#demo)

# 04 · Research evidence tracing

**Can a row shuffle change an accuracy score?** &nbsp; · &nbsp; Python · CSV / JSON

Predictions and reference labels can arrive in different orders. A row count alone cannot tell us whether the files describe the same samples. The scorer needs to make that assumption visible.

## My contribution

- I extended the scoring tool to pair records by sample ID across CSV and JSON inputs. I added checks for empty or repeated IDs and rejected mismatched sample sets.
- I recorded the alignment method with the computed evidence. Reviewers can now distinguish a positional comparison from a verified ID match.

## Architecture

![Research evidence tracing](../assets/scoring.svg)

Two inputs reach the alignment step. It can compare by row or validate a one-to-one ID mapping. Valid pairs produce a score and an evidence record. Invalid keys stop the calculation.

## Recorded run

These four rows deliberately expose a matching error. Their scores say nothing about model quality. The offline tool did not retrieve papers, retrain a model or verify training provenance.

| Step | Observed behavior | Readout |
|---|---|---|
| 1. Read both files | Predictions arrive in order B, A, D, C. Reference labels arrive in order A, B, C, D. | Predicted IDs **B A D C** · Reference IDs **A B C D** · Matched **—** |
| 2. Compare by position | Every value meets the wrong label. All four comparisons fail. | Predicted IDs **B A D C** · Reference IDs **A B C D** · Matched **0/4** |
| 3. Join by sample ID | With the very same inputs, all four pairs now match. Only the pairing rule changed. | Predicted IDs **A B C D** · Reference IDs **A B C D** · Matched **4/4** |
| 4. Repeat an ID | A second A replaces B. The scorer rejects the ambiguous mapping. | Predicted IDs **A A D C** · Reference IDs **A B C D** · Matched **Rejected** |
| 5. Change the sample set | A new test replaces B with E. Equal row counts cannot hide a missing sample. | Predicted IDs **E A D C** · Reference IDs **A B C D** · Matched **Rejected** |

[Sanitized run data · JSON](../traces/scoring.json)
