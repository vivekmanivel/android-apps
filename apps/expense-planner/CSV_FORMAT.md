# Expense Planner file formats

Version 1 (M5; report CSV added in M6). Everything here is plain text you can open in any editor or spreadsheet. The formats are written for people moving their data in or out, so nothing about them is secret: the full export is **not encrypted** (encrypted backups arrive in M7, PLAN §3.13).

All CSV files follow [RFC 4180](https://www.rfc-editor.org/rfc/rfc4180):

- fields are separated by commas and records end with CRLF;
- a field holding a comma, a double quote, a line break, or leading or trailing spaces is quoted, and a double quote inside a quoted field is doubled (`"says ""hi"""`);
- the text is UTF-8.

## 1. Full export (`expense-planner-full-1`)

**Export everything** (More → Import and export) writes a zip. It holds every synced record, with ids, so it can be read back losslessly. It is how you move to another install, or keep a copy outside the app.

### Contents

| Entry | Contents |
|---|---|
| `manifest.csv` | Two columns, `key,value`. `format` is `expense-planner-full-1`. `exported_at` is the export time in milliseconds since 1970 (UTC). |
| `<table>.csv` | One file per synced table, named after the table (`txn.csv`, `account.csv`, `payee_rule.csv`…). The first row lists the column names; each further row is one record. |

The tables, in the order they are written (parents before children):

`app_setting`, `exchange_rate`, `person` (from schema 2), `category`, `tag`, `account`, `account_group`, `account_group_member`, `payee`, `payee_alias`, `payee_rule`, `credit_card_details`, `loan`, `loan_rate_change`, `reconciliation`, `holiday`, `recurring_rule`, `recurring_decision`, `csv_import_profile`, `import_batch`, `capture_template`, `txn`, `txn_split`, `txn_tag`, `transfer`, `attachment`, `receipt_item` and `item_rule` (from schema 3), `recurring_occurrence`, `reminder`, `savings_goal`, `earmark_entry` (from schema 3), `budget_plan`, `budget_line`, `budget_person_line`, `reimbursement` and `reimbursement_payment` (from schema 4), `purchase_protection` (from schema 5), `shop_item_pref` (from schema 6), `saved_report`.

Columns are those of the database schema (PLAN §4). Every table has `id`, `created_at`, `updated_at`, `deleted_at`, `hlc` and `device_id`.

### Values

| Kind | Written as |
|---|---|
| Empty cell | `NULL` |
| Money | Whole minor units of the row's currency, for example `1234` for £12.34. Signs come from the type and direction columns; amounts are never negative. |
| Currency | ISO 4217 code (`GBP`) |
| Date | ISO 8601 date (`2026-10-11`) |
| Timestamp | Milliseconds since 1970 (UTC) |
| Yes/no | `1` or `0` |
| Exchange rate, percentage | Decimal text with a `.` point (`1.1764`) |
| JSON columns | As stored (for example `capture_template.debit_keywords`) |
| Binary | Base64 |

Records you deleted are exported too, with `deleted_at` set, so that an import removes them.

### What is left out

These stay on the device and are never exported (ADR-023):

- captured messages and their text;
- watched senders and apps;
- template counters;
- alarms;
- drafts;
- caches (balances, suggestions, the search index);
- device settings.

Attachment **files** are not in the zip yet; their records are (M7 adds the files).

### Importing

**Import an export** reads a zip with this manifest. Each record is written by id, through the normal write path:

- a record already present is updated;
- a new one is added;
- one marked deleted in the export is deleted here.

Nothing else is removed. Seeded records (the default categories and settings) share ids on every install, so they merge rather than double. The import is a normal change, so it syncs (M8) like any edit.

A file with a different `format` is refused.

## 2. Transactions CSV

**Export transactions** writes one CSV of every live transaction, newest first, with names instead of ids. It is meant for spreadsheets and other apps. It starts with a UTF-8 byte-order mark so spreadsheet apps read £, € and accents correctly.

| Column | Contents |
|---|---|
| `Date` | The transaction's local date, ISO 8601 |
| `Account` | Account name |
| `Amount` | Signed, in major units with a `.` decimal point and no grouping: `-12.34` is money out of the account, `12.34` money in |
| `Currency` | The account's ISO 4217 code |
| `Type` | `EXPENSE`, `INCOME`, `TRANSFER` or `ADJUSTMENT` |
| `Payee` | Payee or payer name |
| `Category` | Category name (empty for splits and transfers) |
| `Tags` | Tag names, comma-separated |
| `Note` | Note |
| `Status` | `PENDING`, `CLEARED` or `RECONCILED` |
| `Transfer account` | For a transfer leg, the other account |
| `Id` | The transaction id |

A transfer appears twice, once per account, with opposite signs. This file can be read back with the statement import below (one account at a time); the full export is the lossless route.

## 3. Bank statements (CSV import)

**Import a bank statement** reads CSV files as banks export them. Nothing is assumed about any particular bank: the wizard guesses, shows its guesses and lets you change each one (BRIEF §8).

| What | Accepted | Guessed by |
|---|---|---|
| Encoding | UTF-8, UTF-8 with BOM, Windows-1252 | A BOM; else whether the bytes are valid UTF-8; else Windows-1252 |
| Separator | Comma, semicolon, tab, vertical bar | The one giving the most consistent number of fields per line, outside quotes |
| Header row | Any row; rows above it are skipped | The first mostly-text row that sits above columns of numbers or dates |
| Footer | Any number of trailing rows ignored | Trailing rows with no date in the date column ("Closing balance") |
| Columns | Date, value date, description, payee, amount *or* money-out and money-in columns, balance, reference, currency, category | Header names |
| Dates | `dd/MM/yyyy`, `MM/dd/yyyy`, `yyyy-MM-dd`, `dd-MM-yyyy`, `MM-dd-yyyy`, `dd.MM.yyyy`, `yyyy/MM/dd`, two-digit years, single-digit days and months, `dd MMM yyyy`, `dd-MMM-yyyy`, `yyyyMMdd` | Every format that reads all the dates. If both day-first and month-first fit, you choose; the phone's own order is preselected |
| Amounts | `1,234.56` or `1.234,56`; `-12.34`, `12.34-`, `(12.34)`, `12.34 DR` (out) and `12.34 CR` (in); currency symbols and codes ignored | Which decimal mark the amounts use |
| Sign | Negative is money out, positive is money out, or separate columns | Separate columns when both are found |

Rows without a readable date or amount, with a zero amount, or in another currency are reported and skipped.

### Duplicates

Statements that overlap import only what is new (ADR-022):

- Each row's content (account, date, amount, description, reference) is hashed.
- If a file holds *k* rows with one hash and earlier imports added *m*, only *k − m* are imported. Two genuine £3.20 coffees on one day are both kept, and re-importing the same statement adds nothing.
- A row matching a transaction recorded another way (typed in, or captured from a message) is shown as "Will skip". The match needs the same account, direction and amount, a date within a day, and the same reference or a similar payee. You can import a "Will skip" row anyway.

### Undo and settings

- Each import is one batch, and **Undo import** removes the batch's transactions in one step (itself undoable).
- The settings you chose can be saved under a name. They are suggested next time for a file with the same header (matched by a hash of the header cells, ignoring case and spacing).

## 4. Shared formats (`expense-planner-templates-1`)

**Share formats** (Message capture settings) writes the message formats you taught as JSON. Others can add them with **Add formats from a file**. The file holds formats only: never messages, account digits or accounts.

```json
{
  "format": "expense-planner-templates-1",
  "templates": [
    {
      "name": "My bank card",
      "channel": "SMS",
      "senderPattern": "EXAMPLEBNK",
      "packageName": null,
      "titlePattern": null,
      "matchRegex": "You spent £(?<amount>[\\d,]+\\.\\d{2}) at (?<merchant>.+?) on card ending (?<account>\\d{4})",
      "directionMode": "DEBIT",
      "debitKeywords": [],
      "creditKeywords": [],
      "amountFormat": "AUTO",
      "dateFormat": null,
      "defaultCurrency": "GBP",
      "priority": 100,
      "sample": false
    }
  ]
}
```

| Field | Meaning |
|---|---|
| `channel` | `SMS` or `NOTIFICATION` |
| `senderPattern` | SMS sender, `*` matching any characters |
| `packageName` | Notification: the app's package |
| `titlePattern` | Notification: a regular expression the title must contain (optional) |
| `matchRegex` | A Java regular expression with named groups. It must have `amount`. It may also have `currency`, `direction`, `account` (last digits), `merchant`, `balance`, `date` and `ref`. |
| `directionMode` | `DEBIT` or `CREDIT` (always that way), or `FROM_GROUP`: the `direction` group's text is looked up in `debitKeywords` and `creditKeywords` |
| `amountFormat` | `AUTO`, `DOT_DECIMAL` (`1,234.56`) or `COMMA_DECIMAL` (`1.234,56`) |
| `dateFormat` | A java.time pattern for the `date` group (`dd-MM-uu`) |
| `defaultCurrency` | ISO 4217 code for amounts the message gives without one |
| `priority` | Lower is tried first |
| `sample` | `true` marks a sample format |

Importing the same file twice adds nothing: a format's id is derived from its channel, sender and expression. Whether a format may add transactions without asking ("trusted") is never shared. Each person decides on their own device.

## 5. Report CSV (M6)

**Export CSV** on any report writes what the report shows, in a form a spreadsheet or script can read back. The file starts with a UTF-8 BOM. Names and values are stable keys, not translated words, so a file reads the same in every language.

The file is laid out in this order:

1. **Figures** (summary reports), one per line: `name,value` or `name,value,detail`, for example `biggest_expense,950.00,Landlord Ltd`.
2. **Unconverted rows**, when some rows had no exchange rate:
   - `unconverted_rows,N`;
   - then one `unconverted_<CODE>,amount` line per currency.
   These rows are not in any total.
3. **Tables.** Each table comes after a blank line if anything precedes it. A line naming the table (`by_category`, `top_payees`, `by_month`, `main`, `transactions`, `schedule`) comes first when the report has several tables or any figures. Then:
   - a header row of column keys (`category,sum,percent_of_total`);
   - the rows;
   - the totals. A totals row is labelled `total`; reports in each account's own currency have one per currency.
4. **Two groupings:** a second-level row leaves the first label column empty and fills the second, straight after its parent row.

Values:

| Kind | Written as |
|---|---|
| Amount | Major units with a `.` point and the currency's usual decimals, no grouping, `-` for negative (`1106.30`, `-87129.94`, `500` for JPY) |
| Count | A whole number |
| Percent | One decimal place, no `%` sign (`55.7`) |
| Day | ISO date (`2026-10-11`) |
| Week | The ISO date of its Monday |
| Month, quarter, year | `2026-10`, `2026-Q4`, `2026` |
| Day of week | `monday` … `sunday` |
| Date range | `2026-10-05..2026-11-04` |
| Fixed words | `uncategorised`, `no_payee`, `no_tag`, `no_group`, `income`, `expense`, `transfer`, `unplanned`, `other`, `total` |
| Empty | Nothing between the commas |

The hand-calculated report fixtures (`fixtures/reports/*/expected/*.csv`, INVENTED data) are in exactly this format.
