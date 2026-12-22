import { forwardRef } from "react";
import { formatMoney } from "../data/accounts";
import "./slip.css";
import styles from "./slip.css?inline";

// Copy only the rendered receipt. React has already escaped all member-entered text.
export function downloadSlip(element, id) {
	const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
 <meta name="viewport" content="width=device-width,initial-scale=1">
 <meta http-equiv="Content-Security-Policy" content="default-src 'none';style-src 'unsafe-inline'">
 <title>Frankwell · Local transaction record</title>
 <style>body{margin:0;padding:4vw;background:#eff4ef}${styles}</style></head>
 <body>${element.outerHTML}</body></html>`;
	const url = URL.createObjectURL(
		new Blob([html], { type: "text/html;charset=utf-8" }),
	);
	const link = document.createElement("a");
	link.href = url;
	link.download = "frankwell-local-" + id + ".html";
	link.click();
	setTimeout(() => URL.revokeObjectURL(url), 1000);
}
const TransactionSlip = forwardRef(function TransactionSlip(
	{ tx, account, date },
	ref,
) {
	const p = tx.plan;
	const fields = [
		["Account", account.name + " •••• " + account.number.slice(-4)],
		[tx.type === "credit" ? "From" : "To", tx.merchant],
		["Transaction type", tx.category],
		[tx.status === "Pending" ? "Scheduled for" : "Transaction date", date],
		["Frequency", p?.frequency],
		["Memo", p?.memo],
		["Reason", tx.reason],
		["Reference", p?.id || tx.id],
	];
	return (
		<article ref={ref} className="slip">
			<div className="slip-brand">
				<span>
					<b>F</b> Frankwell Credit Union
				</span>
				<small>System generated</small>
			</div>
			<div className="slip-total">
				<h1>
					{tx.status === "Completed"
						? "Transaction receipt"
						: "Transaction details"}
				</h1>
				<strong>
					{tx.amount < 0 ? "−" : "+"}
					{formatMoney(tx.amount)} <small>USD</small>
				</strong>
				<span data-state={tx.status}>{tx.status}</span>
			</div>
			<dl>
				{fields.map(
					([key, value]) =>
						value && (
							<div key={key}>
								<dt>{key}</dt>
								<dd>{value}</dd>
							</div>
						),
				)}
			</dl>
			<footer>Please retain this receipt for your records</footer>
		</article>
	);
});
export default TransactionSlip;
