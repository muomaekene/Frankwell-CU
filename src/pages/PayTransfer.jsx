import RecipientForm from "../components/RecipientForm";
import TransferProgress from "../components/TransferProgress";
import { useState, useEffect, useRef } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import {
	ArrowsLeftRight,
	PaperPlaneTilt,
	Globe,
	Receipt,
	Users,
	Wallet,
	Bank,
	CreditCard,
} from "@phosphor-icons/react";
import { useBank } from "../BankContext";
import {
	methods,
	id,
	eligible,
	day,
	parseAmount,
	validate,
	submitPayment,
} from "../bank";
import { formatMoney } from "../data/accounts";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const options = {
	internal: [ArrowsLeftRight, "Move funds between checking and savings."],
	external: [Wallet, "Transfer to your account at another bank."],
	ach: [Bank, "Send an ACH payment to a US recipient."],
	wire: [PaperPlaneTilt, "Wire funds within the United States."],
	international: [Globe, "Send USD to an overseas recipient."],
	bill: [Receipt, "Make a one-time or repeating bill payment."],
	card: [CreditCard, "Reduce your Frankwell card balance."],
	recipients: [Users, "Manage saved recipients, banks and billers."],
};
export default function PayTransfer() {
	const { method } = useParams();
	if (!method)
		return (
			<section className="stack">
				<h1>Pay & Transfer</h1>
				<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
					{Object.entries(options).map(([key, [Icon, text]]) => (
						<Link key={key} to={"/pay-transfer/" + key}>
							<Card className="p-6 h-full hover:border-green-700 transition">
								<Icon
									size={28}
									weight="duotone"
									className="text-[#397747] mb-5"
								/>
								<h2>{methods[key] || "Recipients & billers"}</h2>
								<p className="muted mt-1">{text}</p>
							</Card>
						</Link>
					))}
				</div>
				<Link className="action" to="/activity?status=Pending">
					Manage scheduled payments →
				</Link>
			</section>
		);
	if (!Object.hasOwn(options, method))
		return <Navigate to="/pay-transfer" replace />;
	return (
		<section className="stack max-w-2xl">
			<Link className="action" to="/pay-transfer">
				← Pay & Transfer
			</Link>
			<h1>{methods[method] || "Recipients & billers"}</h1>
			{method === "recipients" ? (
				<Recipients />
			) : (
				<Payment key={method} method={method} />
			)}
		</section>
	);
}
function Recipients() {
	const { recipients, transactions, update } = useBank();
	const [editing, setEditing] = useState(null);
	const [revision, setRevision] = useState(0);
	function save(entry) {
		update((m) => {
			if (
				m.transactions.some(
					(t) => t.status === "Pending" && t.plan.to === entry.id,
				)
			)
				throw Error("A scheduled payment uses this recipient.");
			return {
				...m,
				recipients: [entry, ...m.recipients.filter((x) => x.id !== entry.id)],
			};
		});
		setEditing(null);
		setRevision((v) => v + 1);
	}
	return (
		<>
			<RecipientForm
				key={editing?.id || revision}
				editing={editing}
				onCancel={() => setEditing(null)}
				onSave={save}
			/>
			{recipients.map((r) => {
				const busy = transactions.some(
					(t) => t.status === "Pending" && t.plan.to === r.id,
				);
				return (
					<div className="panel stack" key={r.id}>
						<h2>{r.name}</h2>
						<p>
							{r.bill ? "Biller" : r.accountType || "Bank"} · {r.bank} ·{" "}
							{r.country} •••• {r.number}
						</p>
						<div className="flex flex-wrap gap-4">
							{(r.bill
								? ["bill"]
								: r.country === "US"
									? ["ach", "wire", "external"]
									: ["international"]
							).map((key) => (
								<Link
									key={key}
									className="action"
									to={"/pay-transfer/" + key + "?to=" + r.id}
								>
									{methods[key]}
								</Link>
							))}
							{busy ? (
								<p className="muted">In use by a scheduled payment</p>
							) : (
								<>
									<button
										className="action"
										onClick={() => {
											setEditing(r);
											window.scrollTo(0, 0);
										}}
									>
										Edit
									</button>
									<button
										onClick={() => {
											if (confirm("Remove " + r.name + "?")) {
												update((m) => ({
													...m,
													recipients: m.recipients.filter((x) => x.id !== r.id),
												}));
												setEditing(null);
											}
										}}
									>
										Remove
									</button>
								</>
							)}
						</div>
					</div>
				);
			})}
		</>
	);
}
function Payment({ method }) {
	const bank = useBank();
	const { accounts, settings, recipients, update, formatDate } = bank;
	const navigate = useNavigate();
	const query = new URLSearchParams(location.search);
	const preferred = query.get("from") || settings.defaultAccount;
	const [from, setFrom] = useState(
		preferred === "savings" ? "savings" : "checking",
	);
	const [plan, setPlan] = useState(null);
	const [error, setError] = useState("");
	const source = accounts.find((a) => a.id === from);
	const destinations =
		method === "internal"
			? accounts.filter((a) => !a.limit && a.id !== from)
			: method === "card"
				? accounts.filter((a) => a.limit)
				: recipients.filter((r) => eligible(method, r));
	const dest = destinations.find((a) => a.id === plan?.to);
	function review(e) {
		e.preventDefault();
		const form = Object.fromEntries(new FormData(e.currentTarget));
		try {
			const request = {
				...form,
				method,
				from,
				id: id(),
				amount: parseAmount(form.amount),
			};
			validate(bank, request);
			setPlan(request);
			setError("");
			window.scrollTo(0, 0);
		} catch (err) {
			setError(err.message);
		}
	}
	const [processing, setProcessing] = useState(false);
	const timer = useRef(null);
	useEffect(() => () => clearTimeout(timer.current), []);
	function confirmPayment(e) {
		e.preventDefault();
		if (timer.current !== null) return;
		setError("");
		setProcessing(true);
		window.scrollTo(0, 0);
		timer.current = setTimeout(() => {
			try {
				update((m) => {
					const current = m.recipients.find((r) => r.id === plan.to);
					if (current && JSON.stringify(current) !== JSON.stringify(dest))
						throw Error("Recipient details changed. Review the payment again.");
					return submitPayment(m, plan);
				});
				navigate("/activity/" + plan.id, { replace: true });
			} catch (err) {
				timer.current = null;
				setProcessing(false);
				setError(err.message);
			}
		}, 1600);
	}
	return (
		<>
			{processing && <TransferProgress plan={plan} />}
			<form onSubmit={review} hidden={!!plan} className="panel stack">
				<label>
					From
					<select value={from} onChange={(e) => setFrom(e.target.value)}>
						{accounts
							.filter((a) => !a.limit)
							.map((a) => (
								<option key={a.id} value={a.id}>
									{a.name} · {a.number}
								</option>
							))}
					</select>
				</label>
				<p className="muted">{formatMoney(source.available)} available</p>
				<label>
					To
					<select
						required
						name="to"
						key={from}
						defaultValue={query.get("to") || ""}
					>
						<option value="" disabled>
							Select destination
						</option>
						{destinations.map((a) => (
							<option key={a.id} value={a.id}>
								{a.name} · {a.bank} {a.number} {a.country}
							</option>
						))}
					</select>
				</label>
				{method === "card" ? (
					<p>Outstanding balance · {formatMoney(destinations[0].balance)}</p>
				) : (
					method !== "internal" && (
						<Link className="action" to="/pay-transfer/recipients">
							Manage recipients & billers
						</Link>
					)
				)}
				<label>
					Amount (USD)
					<input
						name="amount"
						inputMode="decimal"
						placeholder="0.00"
						required
					/>
				</label>
				<div className="grid gap-4 sm:grid-cols-2">
					<label>
						Send on
						<input
							type="date"
							name="date"
							required
							min={day()}
							max="2099-12-31"
							defaultValue={day()}
						/>
					</label>
					<label>
						Frequency
						<select name="frequency">
							<option>Once</option>
							<option>Weekly</option>
							<option>Monthly</option>
						</select>
					</label>
				</div>
				<label>
					Memo (optional)
					<input name="memo" maxLength={100} />
				</label>
				<Button>Review payment →</Button>
			</form>
			{plan && !processing && (
				<form onSubmit={confirmPayment} className="panel stack">
					<h2>Review payment</h2>
					<strong className="text-3xl">{formatMoney(plan.amount / 100)}</strong>
					<p>
						{source.name} → {dest?.name} {dest?.bank} {dest?.number}{" "}
						{dest?.country} {dest?.accountType}{" "}
						{dest?.routingSuffix
							? "Routing ending in " + dest.routingSuffix
							: dest?.swift}
					</p>
					<p>
						{formatDate(plan.date)} · {plan.frequency} · No fees
					</p>
					{plan.memo && <p>{plan.memo}</p>}
					<p className="notice">
						Scheduled payments run while you’re signed in or when you next
						access your account. Repeating payments continue until cancelled or
						a payment fails.
					</p>
					<div className="flex flex-wrap gap-2">
						<Button>Confirm payment</Button>
						<Button
							type="button"
							variant="secondary"
							onClick={() => {
								setPlan(null);
								setError("");
							}}
						>
							Edit details
						</Button>
					</div>
				</form>
			)}
			{error && <p role="alert">{error}</p>}
		</>
	);
}
