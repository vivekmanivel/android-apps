# Expense Planner user guide

*For Expense Planner 1.27 on Android and Windows (also macOS and Linux). Last updated 30 November 2026.*

Expense Planner keeps your household's money records on your own devices. There is no account to create. It works without the internet. Adding an everyday expense takes a few seconds.

**Contents**
1. [Getting started](#1-getting-started)
2. [Adding expenses, income and transfers](#2-adding-expenses-income-and-transfers)
3. [Speaking an entry](#3-speaking-an-entry)
4. [Receipts and item prices](#4-receipts-and-item-prices)
5. [Reading payments from your bank](#5-reading-payments-from-your-bank)
6. [Transactions, search and the calendar](#6-transactions-search-and-the-calendar)
7. [Accounts](#7-accounts)
8. [Categories, tags, payees and people](#8-categories-tags-payees-and-people)
9. [Planning: budgets, recurring bills and the forecast](#9-planning-budgets-recurring-bills-and-the-forecast)
10. [Goals, round-ups and the bills pot](#10-goals-round-ups-and-the-bills-pot)
11. [Debts, money with people, claims, returns](#11-debts-money-with-people-claims-returns)
12. [Reports](#12-reports)
13. [Home](#13-home)
14. [Your computer: sync, the Windows app and Open on a computer](#14-your-computer)
15. [Backups, Google Drive, export and moving phones](#15-backups-google-drive-export-and-moving-phones)
16. [Reminders and notifications](#16-reminders-and-notifications)
17. [Settings, security and privacy](#17-settings-security-and-privacy)
18. [Questions and fixes](#18-questions-and-fixes)

---

## 1. Getting started

**Install**
- Android: from Google Play, or the APK from the [download page](https://vivekmanivel.github.io/android-apps/).
- Windows: the `.msi` installer from the same page.

**The setup journey** runs the first time you open the app. Every step can be changed later in **More**. It asks for:
1. **Your household's name.** It appears on the monthly family summary.
2. **Currencies.** Your main currency, and any others you use.
3. **Accounts.** For each account, give:
   - its name and type (current, savings, credit card, cash, loan…);
   - its balance today. For an overdrawn account or a card you owe on, type a minus sign or switch **Overdrawn** on. **Balance after saving** shows what the account will read.
4. **Categories.** A starter set (Housing, Utilities, Food, Transport…) with sub-categories. Keep, rename or hide any of them.
5. **Tags.** A starter set of tags: Holiday, Travel, Gift, Family event, Moving house, Education, Health, Work claim, Refund, Reward, One-off, Overseas, Debt repayment, Savings, Investment and Adjustment. Tags cut across categories: a hotel and a meal can both be tagged *Holiday*. Rename, hide or add your own.
6. **Features.** Switch on the extras you want, such as reminders, reading bank notifications or voice. Each asks for its Android permission only when you switch it on.

On a computer, the app first asks for a **passphrase**. It encrypts the app's data there. Keep it safe: without it the data can't be opened.

## 2. Adding expenses, income and transfers

The round buttons at the bottom right of the screen are, nearest your thumb first:
- **+**: add an entry;
- the **camera**: add an entry from a receipt;
- the **lightning bolt**: a quick expense to finish later.

**Quick add** (the + button):
1. Type or speak the amount on the keypad.
2. Choose **who you paid**. Once you choose a payee, its past entries are offered on one line. Tap one to fill in the category, account and tags.
3. Choose a **category** if it isn't already filled in. Use **New category or sub-category** to make one on the spot.
4. Tap **Save**.

A repeat expense takes three taps: open, tap the **Recent** entry, Save.

**Other things in quick add:**
- **Expense, income or transfer** at the top.
- **More options:** date, account, note and tags.
- **Repeat every month** also makes a recurring item.
- **Split equally with** shares a bill with other people.
- **Possible duplicate** shows under the amount when a matching entry already exists.

**The full form**, from **⋮ Edit** on any entry, has three sections: **Amount and account**, **Details** and **Notes and receipts**. It also has:
- **Return or warranty**: a return-by date and a warranty end (14, 28 or 30 days, 1 or 2 years, or a date);
- **Item prices**: type the prices of just the items you want to track. Nothing checks that they add up to the total;
- splits across categories, several tags, the person who spent it, and attachments.

**Quick expense** (the lightning button) saves "something was spent here" without an amount. Finish it later from the **To finish** list on Home.

**Undo:** deleting or changing in bulk shows an **Undo** bar for six seconds.

## 3. Speaking an entry

Tap the **mic** in quick add and say the entry naturally, for example *"twelve pounds fifty at Tesco for groceries yesterday"*. The app fills in:
- the amount;
- the payee;
- the category;
- the account;
- tags;
- the date.

If it heard another amount, a **Use 12** button swaps it in.

- Speech is turned into text by your phone's own recogniser. Expense Planner never records audio.
- **Teach a word:** if it keeps hearing "tess co", teach it that this means Tesco (**Settings → Voice**).
- If your phone has no offline recogniser, Android's online speech service is used. It is on by default and you can turn it off in **Settings → Voice**. See [VOICE_SETUP.md](VOICE_SETUP.md) for phones where voice won't start.

## 4. Receipts and item prices

**Scan a receipt** with the camera button:
1. Line the receipt up in the frame. The app reads it on the phone and fills in the shop, total and date.
2. **Check what was read** shows boxes round the lines it used. If a field is wrong, tap the right line to correct it. A corrected total is remembered for that shop.
3. Items are read too, and sorted into your categories. The entry is saved as one transaction split by category (for example Groceries £34.10 and Pets £6.00).

**Item prices** (More) shows any item's price over time:
- the lowest, highest and average price;
- **where it's been cheapest in the last 90 days**;
- a **price per litre or kilogram** worked out from pack sizes such as "2L" or "6x330ML".

You can save item prices as CSV or PDF.

**Usual items at a shop:** once you have kept items from a shop at least twice, quick add offers the things you usually buy there. Tap a price to change it before adding. An item's menu can make it **always offer** or **never offer**.

## 5. Reading payments from your bank

The app can turn your bank's payment notifications into entries for you to check. Each one lands in **Review**, where you accept, change or dismiss it. Duplicates of entries you already have are spotted and not added twice.

- **Banking-app notifications** (every version): **More → Capture → Notification access**. Choose which banking apps to watch. Notifications from any other app are ignored and never stored.
- **Bank texts** (the full version from the download page only; not the Google Play version): choose the senders to watch.
- **Teach a format:** when a message isn't understood, select the amount, payee and date in it once. Messages like it are understood from then on.
- **How long message text is kept:** captured message text is deleted after 90 days by default. You can choose 7, 30, 90 or 365 days. What was understood from it stays.
- **If Android greys out notification access** ("Controlled by restricted setting") after installing from a download: open **App info → ⋮ → Allow restricted settings**, then try again. The setup journey shows the steps.

**Importing a statement:** **More → Import** a CSV file from your bank. A preview marks duplicates, and you can undo the whole import. **Columns and format** lets you say which column is which. See [CSV_FORMAT.md](CSV_FORMAT.md).

## 6. Transactions, search and the calendar

- **Transactions** lists everything, newest first. Search by payee, note, amount, category or tag, and filter by account, date, person or tag.
- **Bulk edit:** long-press entries to select them, then set a category, add a tag, set a person or delete. One undo covers the lot.
- **Copy as a new transaction** is in the editor's menu.
- **Calendar** (the calendar button) shows:
  - each day's spending, shaded against the month's busiest day;
  - a dot on days with income;
  - bills still to come;
  - a **?** on past days with nothing entered;
  - a ✓ on no-spend days.

## 7. Accounts

The **Accounts** tab shows each account's balance and your **net worth**, in groups: Everyday, Savings, Credit, Loans and Joint. Every balance is worked out from its transactions, so it always adds up.

- **Account types:** current, savings, cash, wallet, credit card, loan and mortgage, in any currency. Balances in other currencies are converted at your saved rates (**More → Exchange rates**).
- **Credit cards:** set the statement day and due day for reminders and the credit report.
- **Loans:** the rate and monthly payment, so the debt plan and reminders can use them.
- **Keep on this device only:** a private account never syncs to your other devices, not even encrypted.
- **Hide or close** an old account. Its history stays.

## 8. Categories, tags, payees and people

On the phone they are under **More** (Categories, Tags, Payees); in the browser, on the **Lists** page.
- **Categories** go two levels deep, such as Food › Groceries. Rename, hide, merge or reorder them.
- **Tags** cut across categories. The app starts with a general set (see the setup journey). Add, rename or hide tags; a deleted starter tag doesn't come back. In quick add, tap a tag once to choose it; the full form takes several.
- **Payees** learn their usual category. Merge duplicates such as "TESCO STORES 2041" and "Tesco".
- **People** in your household. "Who spent it" shows on each entry, and a person budget (such as an allowance) counts only what that person spends.

## 9. Planning: budgets, recurring bills and the forecast

**Plan → Budget:** set a planned amount per category for each month, or for a period that starts on your pay day (Settings). You can see what has been spent so far and what is left. Alerts warn you as a line nears its limit.
- The budget wizard starts you from last period, or from your recurring income, bills and goals.
- A line can carry over what is left at the end of the period.

**Plan → Recurring:** bills, subscriptions, salary and loan payments on any schedule (weekly, monthly, on the last working day…).
- Each one can **post automatically** on the day or **remind** you first.
- **Subscriptions** (the button on this tab) shows the monthly and yearly cost, renewal dates, price changes and trial ends.

**Cash flow forecast** (a built-in report): your balances for the coming weeks, from your recurring items. It shows when an account will run low.

## 10. Goals, round-ups and the bills pot

**Goals** (Plan → Goals): save for a holiday, a car or an emergency fund.
- Set a target and a date. The app shows what to put by each month.
- **Contributions** can be a recurring transfer to the goal's account.
- Progress shows on Home. A goal can be paused or finished.

**Round-ups:** on a current, cash or wallet account, a £1.97 purchase is rounded to £2.00. The 3p goes to **Round-ups** and can be moved to savings. Home shows what round-ups have set aside this month.

**Bills pot** (More): set money aside each month for bills that don't come monthly, such as insurance, the TV licence or water.
- The app works out the monthly amount.
- With **Make it real**, the pot is held in a savings account: a monthly transfer moves the money, and covered bills are paid from it.
- You get a reminder if a transfer is late, or a month before a bill the pot won't cover.

**No-spend days:** Home counts days with no everyday spending. Bills and fixed costs don't count. Gentle challenges are optional.

## 11. Debts, money with people, claims, returns

- **Debt plan** (More): choose cards and loans to clear, a monthly amount and an order:
  - **Avalanche**: the least interest;
  - **Snowball**: the smallest debt first;
  - your own order.
  It shows the date you'll be debt-free and the interest saved. **Make it my plan** adds a budget line.
- **Owed and owing** (More): lend to or borrow from someone outside the household, settle up in part or in full, and share a balance as text. You can get a reminder if it isn't settled in two weeks.
- **Split a bill:** in quick add, or **⋮ Split with…** on a saved purchase. Split equally, by amount or by shares. Your share counts as your spending.
- **Claims** (More): mark a purchase **To claim** from your employer, then **claimed** and **paid back**. You get a reminder after 30 days. Reports can leave out money waiting to be paid back.
- **Returns and warranties** (More): every purchase with a return or warranty date. The reminder has **Returned** and **Keep** buttons.

## 12. Reports

The **Reports** tab has built-in reports, and you can build your own:
- spending by category and by payee;
- income against spending;
- month by month;
- net worth over time;
- budget against actual;
- cash flow;
- credit cards;
- recurring costs;
- the **monthly family summary**.

- Tap any bar, slice or row to see the transactions behind it.
- **The report builder:** choose the measures, grouping, filters, period and chart, then save it.
- **Save or share** a report as **PDF** or **CSV**.
- Amounts in other currencies are converted. Anything that can't be converted is listed separately, never guessed.

## 13. Home

Home shows:
- this month's **pulse**: spent, left to spend, and how you're doing against your budget;
- **insights**, such as "Eating out is 40% higher than usual";
- upcoming bills;
- goals;
- round-ups;
- no-spend days;
- the **To finish** list.

The insights are worked out by fixed rules on your device. No AI is used.

**Widgets:** add quick add, balances, budget or bills to your Android home screen. A **Quick Settings tile** and an optional notification also open quick add.

## 14. Your computer

There are two ways to use a computer, and they can be used together.

**A. The Windows app, synced with your phone over Wi-Fi**
1. Install the `.msi` and choose a passphrase.
2. On the phone, open **More → Devices and sync → Pair a device**. Scan the QR code shown on the computer, or compare the six-digit code.
3. From then on, changes go both ways whenever both devices are on the same home network.
   - Sync goes straight between your devices, encrypted with TLS 1.3. It never uses the internet or a server.
   - On the phone, sync also runs in the background about every 15 minutes on Wi-Fi. You can turn this off with **Sync in the background**.
   - If the same thing is changed on two devices, the latest change wins, field by field. Real conflicts are shown for you to choose.

**B. Open on a computer (no install)**
1. On the phone, open **More → Open on a computer** and switch it on. It shows a web address.
2. Type the address into a browser on a computer on the same Wi-Fi.
3. Allow the computer on the phone, after checking that the six-digit codes match. You can also allow it from the notification.

In the browser you can:
- see Home, transactions, accounts, budgets and reports;
- add, edit and delete entries, transfers, return dates and item prices;
- change this month's budget;
- manage payees, categories and tags;
- import a statement with full column mapping;
- download reports.

**Refresh** (or press R) gets the latest from the phone. Ctrl+Z undoes the latest change.

While it is on, the phone shows a notification with **Stop**. It switches itself off after a while without use, or when Wi-Fi drops. Accounts kept on the phone only never appear in the browser.

## 15. Backups, Google Drive, export and moving phones

- **Backup files** (More → Backup): a `.expenseplan` file holding everything, receipt photos included.
  - It is encrypted with a passphrase you choose. Without it nobody can open the file, not even the developer.
  - **Automatic backups** keep the last few to a folder you choose. They are checked weekly to make sure they can be restored.
- **Google Drive** (standard versions):
  - On the phone, open **More → Backup → Google Drive** and sign in on Google's own screen. The app backs up once a day to an "Expense Planner backups" folder in your Drive. Backups are encrypted on your device first, so Google can't read them.
  - The Windows app can do the same (it opens Google in your browser to sign in).
  - The app can see only the files it creates in your Drive.
  - **Also copy saved exports to Drive** copies the CSV and PDF reports you save. Those copies are not encrypted.
- **Restore:** on a new or reset phone, choose **Restore** in the setup journey or in Backup. Pick a backup file or Google Drive, then type the passphrase.
- **Moving to a new phone:** either restore a backup, or pair the new phone with a device that has your data and let it sync.
- **Export everything** (More → Export) as plain CSV files you can open anywhere. See [CSV_FORMAT.md](CSV_FORMAT.md).

## 16. Reminders and notifications

- **Daily reminder** to add today's expenses. It comes only on days you haven't added anything.
- **Weekly summary.**
- **Bill reminders** and **budget alerts**.
- **Goal, claim, loan, return and pot reminders.**

The Google Play version uses ordinary alarms, which can be a few minutes late. The download version can use exact alarms. Reminders come back after the phone restarts.

## 17. Settings, security and privacy

- **Appearance:** light, dark or the system's, plus a choice of accent colours.
- **Privacy:** no analytics, crash reports, adverts or tracking. The app never contacts the developer.
  - On a phone, the database is encrypted with a key held by Android's secure key store.
  - On a computer, the key comes from your passphrase.
  - The full policy is in **More → Data and privacy** and at the [privacy page](https://vivekmanivel.github.io/android-apps/apps/expense-planner/privacy.html). **More → About** explains the security in detail.
- **Purge deleted items:** deleted items are kept so you can undo, and so your other devices learn of the deletion. After a backup you can remove them for good.
- **Versions:**
  - **Google Play:** no text-message reading, no exact alarms.
  - **Full** (download page): adds bank-text reading.
  - **Airgap:** no network at all, so no sync, Drive or Open on a computer.

## 18. Questions and fixes

- **A balance looks wrong.** Open the account and check its opening balance. Overdrawn starts need a minus sign; **Balance after saving** shows the result. Every balance is worked out from its transactions, so the transaction list explains it.
- **Voice doesn't start.** See [VOICE_SETUP.md](VOICE_SETUP.md).
- **Notification access is greyed out.** See section 5.
- **Devices don't sync.** Both must be on the same home Wi-Fi, which mustn't be a guest network. The app must be open on the computer, and the phone needs the **Nearby devices / local network** permission.
- **The browser can't connect.** Use the address shown on the phone. Both devices must be on the same network, and some office or public networks block devices from reaching each other.
- **Forgot the computer passphrase.** It can't be recovered. Restore from a backup or re-sync from your phone after reinstalling.
- **Lost the backup passphrase.** That backup can't be opened. Make a new backup with a new passphrase.
