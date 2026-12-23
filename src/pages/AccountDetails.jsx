import { Snowflake, LockOpen, CircleNotch } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { useBank } from "../BankContext";
import { Activity } from "./Activity";
import { formatMoney } from "../data/accounts";
import Button from "../components/ui/Button";
import { alertMember, chargeCard } from "../bank";
export default function AccountDetails() {
	const [phase, setPhase] = useState("idle");
	const loading = phase === "loading";
	useEffect(() => {
		if (!loading) return;
		const timer = setTimeout(() => setPhase("complete"), 900);
		return () => clearTimeout(timer);
	}, [loading]);
	const [error, setError] = useState("");
	const { accountId } = useParams();
	const { accounts, update, frozen } = useBank();
	const progress = frozen ? "Freezing card…" : "Unfreezing card…";
	const a = accounts.find((a) => a.id === accountId);
	if (!a) return <Navigate to="/accounts" replace />;
	function toggle() {
		if (loading) return;
		update((m) =>
			alertMember(
				{ ...m, frozen: !m.frozen },
				m.frozen ? "Card unlocked" : "Card frozen",
				"/accounts/credit",
			),
		);
		setPhase("loading");
		setError("");
	}
	return (
		<div className="stack">
			<Link className="action" to="/accounts">
				← Accounts
			</Link>
			<div className="panel stack">
				<h2>
					{a.name} · {a.number}
				</h2>
				<strong className="text-3xl">
					{a.balance < 0 ? "−" : ""}
					{formatMoney(a.balance)}
				</strong>
				<p>
					Available {a.limit ? "credit" : "balance"} ·{" "}
					{formatMoney(a.available)}
				</p>
				{a.limit ? (
					<>
						<p>Credit limit · {formatMoney(a.limit)}</p>
						<p role="status" aria-atomic="true">
							{loading
								? progress
								: frozen
									? "Card is frozen."
									: "Card is active."}{" "}
							Payments toward your balance are always available.
						</p>
						<div>
							<Button
								variant="secondary"
								className="min-w-48 disabled:cursor-wait"
								disabled={loading}
								aria-busy={loading}
								type="button"
								onClick={toggle}
							>
								{loading ? (
									<span className="card-action">
										<CircleNotch
											size={19}
											weight="bold"
											className="animate-spin"
											aria-hidden="true"
										/>
										{progress}
									</span>
								) : (
									<span
										key={frozen ? "frozen" : "active"}
										className={
											phase === "complete"
												? "card-action card-action-changed"
												: "card-action"
										}
									>
										{frozen ? (
											<LockOpen size={19} weight="duotone" aria-hidden="true" />
										) : (
											<Snowflake size={19} aria-hidden="true" />
										)}
										{frozen ? "Unfreeze" : "Freeze"} card
									</span>
								)}
							</Button>
						</div>
						{!frozen && !loading && (
							<details>
								<summary className="font-bold cursor-pointer">
									Card purchase
								</summary>
								<form
									className="stack mt-4 max-w-sm"
									onSubmit={(e) => {
										e.preventDefault();
										const amount = new FormData(e.currentTarget).get("amount");
										try {
											update((m) => chargeCard(m, amount));
											e.currentTarget.reset();
											setError("");
										} catch (err) {
											setError(err.message);
										}
									}}
								>
									<label>
										Cedar Lane Market · Amount (USD)
										<input name="amount" inputMode="decimal" required />
									</label>
									<Button variant="secondary">Post purchase</Button>
									{error && <p role="alert">{error}</p>}
								</form>
							</details>
						)}
						<Link className="action" to="/pay-transfer/card">
							Pay credit card →
						</Link>
					</>
				) : (
					<Link className="action" to={"/pay-transfer/internal?from=" + a.id}>
						Transfer money →
					</Link>
				)}
			</div>
			<Activity accountId={a.id} />
		</div>
	);
}
