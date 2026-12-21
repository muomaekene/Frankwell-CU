import { Link, useSearchParams, useParams } from "react-router-dom";
import { useBank } from "../BankContext";
import { cancel } from "../bank";
import RecentTransactions from "../components/transactions/RecentTransactions";
import Button from "../components/ui/Button";
import { formatMoney } from "../data/accounts";
import { download } from "../download";
export function Activity({ accountId }) {
	const { accounts, transactions } = useBank();
	const [params, set] = useSearchParams();
	const get = (k) => params.get(k) || "";
	function field(name) {
		return {
			name,
			value: get(name),
			onChange: (e) => {
				if (e.target.value) params.set(name, e.target.value);
				else params.delete(name);
				set(params, { replace: true });
			},
		};
	}
	const filtered = transactions.filter(
		(t) =>
			(!(accountId || get("account")) ||
				t.accountId === (accountId || get("account"))) &&
			(!get("status") || t.status === get("status")) &&
			(!get("type") || t.type === get("type")) &&
			(!get("start") || t.date >= get("start")) &&
			(!get("end") || t.date <= get("end")) &&
			Math.abs(t.amount) >= Number(get("min")) &&
			(!get("max") || Math.abs(t.amount) <= Number(get("max"))) &&
			[t.merchant, t.category, t.plan?.memo, t.id, t.amount]
				.join(" ")
				.toLowerCase()
				.includes(get("q").trim().toLowerCase()),
	);
	return (
		<section className="stack">
			<h1>Transactions</h1>
			<div className="panel grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
				<label>
					Search
					<input
						type="search"
						placeholder="Name, memo or reference"
						{...field("q")}
					/>
				</label>
				{!accountId && (
					<label>
						Account
						<select {...field("account")}>
							<option value="">All accounts</option>
							{accounts.map((a) => (
								<option key={a.id} value={a.id}>
									{a.name}
								</option>
							))}
						</select>
					</label>
				)}
				<label>
					Status
					<select {...field("status")}>
						<option value="">All statuses</option>
						{["Completed", "Pending", "Failed", "Cancelled"].map((s) => (
							<option key={s}>{s}</option>
						))}
					</select>
				</label>
				<label>
					Direction
					<select {...field("type")}>
						<option value="">All activity</option>
						<option value="credit">Incoming</option>
						<option value="debit">Outgoing</option>
					</select>
				</label>
				<label>
					From
					<input type="date" {...field("start")} />
				</label>
				<label>
					Through
					<input type="date" {...field("end")} />
				</label>
				<label>
					Minimum ($)
					<input type="number" min="0" step=".01" {...field("min")} />
				</label>
				<label>
					Maximum ($)
					<input type="number" min="0" step=".01" {...field("max")} />
				</label>
			</div>
			<div className="flex justify-between">
				<span aria-live="polite">{filtered.length} results</span>
				<button className="action" onClick={() => set({})}>
					Reset filters
				</button>
			</div>
			{filtered.length ? (
				<RecentTransactions full transactions={filtered} />
			) : (
				<p className="notice">No matching transactions.</p>
			)}
		</section>
	);
}
export function Receipt() {
	const { id } = useParams();
	const { accounts, transactions, formatDate, update } = useBank();
	const tx = transactions.find((t) => t.id === id);
	if (!tx)
		return (
			<Link to="/activity">Transaction not found. Return to activity.</Link>
		);
	const account = accounts.find((a) => a.id === tx.accountId);
	const p = tx.plan;
	const lines = [
		tx.status + " · " + tx.category,
		(tx.amount < 0 ? "−" : "+") + formatMoney(tx.amount) + " USD",
		account.name + " " + account.number,
		tx.merchant,
		formatDate(tx.date),
		p?.frequency,
		p?.memo,
		tx.reason,
		"Reference " + (p?.id || tx.id),
	].filter(Boolean);
	return (
		<section className="stack max-w-2xl">
			<Link className="action" to="/activity">
				← All transactions
			</Link>
			<div className="panel stack">
				<p className="action">Frankwell Credit Union · Fictional account</p>
				<h1>{lines[0]}</h1>
				<strong className="text-3xl">{lines[1]}</strong>
				{lines.slice(2).map((line, i) => (
					<p key={i}>{line}</p>
				))}
				{tx.status === "Pending" && (
					<>
						<p className="notice">
							Scheduled for {formatDate(tx.date)}. No funds have moved yet.
						</p>
						<Button
							variant="secondary"
							onClick={() => {
								if (confirm("Cancel this payment and any future repeats?"))
									update((m) => cancel(m, id));
							}}
						>
							Cancel scheduled payment
						</Button>
					</>
				)}
				<div className="flex gap-4 flex-wrap">
					<Button onClick={() => download(id, lines)}>
						Download {tx.status === "Completed" ? "receipt" : "details"}
					</Button>
					<Button variant="secondary" onClick={() => window.print()}>
						Print
					</Button>
				</div>
			</div>
			<Link className="action" to={"/accounts/" + account.id}>
				View account →
			</Link>
			<Link className="action" to="/pay-transfer">
				Pay & Transfer →
			</Link>
		</section>
	);
}
