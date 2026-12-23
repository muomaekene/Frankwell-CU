# Frankwell Credit Union frontend

This React app records activity only in the browser. Never enter real banking details. It stores member records locally. New passwords use salted PBKDF2 verifiers. There is no server, bank connection, email delivery or real authentication.

## Run locally

Use Node 22.12+ and the existing Yarn lockfile. Run `yarn install` if dependencies are missing, then `yarn dev`. Open the URL printed by Vite. For a static deployment, serve the output of `yarn build` with an index.html fallback for client routes. Use localhost or HTTPS for browser UUID support.

Sign in with **t.ludwik** and initial password **Cedar!River27**, or create a separate local member. Previously registered accounts can use their previous PIN in the password field. The password can be changed under Settings → Security. Remembering a session keeps it across browser restarts. Signing out keeps the member's activity.

## Try the main flows

- Transfer $500 from checking to savings. The original $8,420.35 and $24,850.00 balances become $7,920.35 and $25,350.00. Both entries share a reference. Refresh and open the individual accounts.
- In Pay & Transfer, use Jordan Ellis for US transfers, Morgan West for international wires, and River Energy for bills. For US recipients, use made-up numbers with nine digits for routing and 6–17 digits for the account. Only the last four digits of each are saved. Input checks do not verify bank ownership or payment eligibility. International accounts use ZZ00FWCU0000 plus four digits and SWIFT code FWCUZZ00. Biller accounts use BILL- plus four digits. All methods use USD, with no fees or currency conversion.
- Choose a future date and weekly or monthly recurrence. Find the next pending entry under Manage scheduled payments. Cancel it to stop the series. Amounts are checked at setup and again at posting. Pending payments do not reserve funds. Failed payments stop the series.
- Open the credit card under Accounts. Post a purchase, freeze the card and pay down the balance. Check both the available credit and funding balance.
- Use View all under Recent transactions to filter history. Open a transaction to print or download it. Monthly statements use posted entries only. Receipts download as standalone HTML and can be printed to PDF. Statements download as plain text. Both disclose that no funds moved.
- Change the theme, date format or default account in Settings → Preferences. Under Settings → Profile, edit your preferred name, contact details, residential and mailing addresses and communication preferences. Changes stay in this browser. Member services saves a topic locally and does not send requests. Member IDs are illustrative.

## Implementation and testing

Run `npm test` with Node's built-in test runner. The pure payment rules in `src/bank.js` calculate amounts in cents. `src/BankContext.jsx` connects those rules to React and browser storage. Each member starts with the same initial accounts and recent activity.

Payment dates use the browser's local calendar. The app processes due entries on sign-in, when restoring a session and every 30 seconds while open. Monthly payments retain the original day when possible and use the last day of shorter months. Only the next occurrence is stored. Use one active tab for changes. There is no cross-device sync or background processing while closed. Data is separate for each browser origin, including localhost and 127.0.0.1.

