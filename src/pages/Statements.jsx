import { useState } from "react";
import { useBank } from "../BankContext";
import { cents, day } from "../bank";
import { download } from "../download";
import Button from "../components/ui/Button";
import { formatMoney } from "../data/accounts";
const money = (n) => (n < 0 ? "−" : "") + formatMoney(n / 100);
export default function Statements() {
	const { accounts, transactions, formatDate, name } = useBank();
	const [month, setMonth] = useState(day().slice(0, 7));
	const [query, setQuery] = useState("");
	const filtered = accounts.filter((a) =>
		(a.name + " " + a.number).toLowerCase().includes(query.toLowerCase()),
	);
	return (
		<section className="stack">
			<h1>Statements & Documents</h1>
			<div className="grid sm:grid-cols-2 gap-4 panel">
				<label>
					Statement period
					<select value={month} onChange={(e) => setMonth(e.target.value)}>
						{Array.from({ length: 12 }, (_, i) => {
							const d = new Date();
							d.setDate(1);
							d.setMonth(d.getMonth() - i);
							return (
								<option value={day(d).slice(0, 7)} key={i}>
									{d.toLocaleString("en-US", {
										month: "long",
										year: "numeric",
									})}
									{i === 0 ? " · month to date" : ""}
								</option>
							);
						})}
					</select>
				</label>
				<label>
					Search accounts
					<input
						type="search"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
					/>
				</label>
			</div>
			{!filtered.length && <p>No matching accounts.</p>}
			{filtered.map((a) => {
				const all = transactions.filter(
					(t) => t.accountId === a.id && t.status === "Completed",
				);
				const rows = all
					.filter((t) => t.date.startsWith(month))
					.sort((a, b) => a.date.localeCompare(b.date));
				const closing = all
					.filter((t) => t.date.slice(0, 7) > month)
					.reduce((n, t) => n - cents(t.amount), cents(a.balance));
				const opening = rows.reduce((n, t) => n - cents(t.amount), closing);
				const lines = [
					name,
					a.name + " " + a.number,
					month + " · USD",
					"Opening balance " + money(opening),
					...rows.map(
						(t) =>
							formatDate(t.date) +
							"   " +
							t.merchant +
							"   " +
							money(cents(t.amount)),
					),
					"Closing balance " + money(closing),
				];
				return (
					<div className="panel stack" key={a.id}>
						<h2>
							{a.name} · {a.number}
						</h2>
						<p>
							{rows.length} posted transactions · Closing balance{" "}
							{money(closing)}
						</p>
						<div>
							<Button
								variant="secondary"
								onClick={() => download(a.id + "-" + month, lines)}
							>
								Download statement
							</Button>
						</div>
					</div>
				);
			})}
		</section>
	);
}
