[← Case index](../README.md) &nbsp; / &nbsp; [Interactive replay ↗](https://alexlxy1201.github.io/engineering-portfolio/ledger.html#demo)

# 02 · ERP accounting

**Does a voucher survive export intact?** &nbsp; · &nbsp; PostgreSQL · XML

A balanced journal entry can be exported incorrectly. I checked the amounts again in the XML, then tested whether the archive would flag a change made after posting.

## My contribution

- I changed the ERP route check to inspect the published OpenAPI schema, so it also finds endpoints nested under routers across framework versions.
- I made archive and export tests create their own balanced voucher inside a transaction. I scoped the database comparison to the export year and checked the exported lines independently.

## Architecture

![ERP accounting](../assets/ledger.svg)

The posting engine writes a voucher and its lines to the ledger. The XML exporter and archive builder read those records independently. Verification checks an archived copy.

## Recorded run

The posting, export and archive services ran in a temporary PostgreSQL database. The amounts are synthetic units. The transaction was rolled back after the check.

| Step | Observed behavior | Readout |
|---|---|---|
| 1. Prepare a sale | The fixture combines 200 units of revenue with 26 units of tax. | Net **200** · Tax **26** · Total **226** |
| 2. Post the voucher | The posting engine records a debit of 226 against two credits totaling 226. | Debit **226** · Credit **226** · Status **POSTED** |
| 3. Read the XML | The exported document contains one voucher. Summing its three lines reproduces both totals. | XML lines **3** · Debit **226** · Credit **226** |
| 4. Verify the archive | The unmodified voucher passes the archive integrity check. | Original debit **226** · Copy debit **226** · Archive check **Passed** |
| 5. Change one amount | The test changes the debit in an archived copy from 226 to 227. The integrity check flags the edit. | Original debit **226** · Copy debit **227** · Archive check **Flagged** |

[Sanitized run data · JSON](../traces/ledger.json)
