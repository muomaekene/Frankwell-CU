import { useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { useBank } from "../BankContext";
import { Activity } from "./Activity";
import { formatMoney } from "../data/accounts";
import Button from "../components/ui/Button";
import { alertMember, chargeCard } from "../bank";
export default function AccountDetails() {
	const [error, setError] = useState("");
	const { accountId } = useParams();
	const { accounts, update, frozen } = useBank();
	const a = accounts.find((a) => a.id === accountId);
	if (!a) return <Navigate to="/accounts" replace />;
	function toggle() {
		update((m) =>
			alertMember(
				{ ...m, frozen: !m.frozen },
				m.frozen ? "Card unlocked" : "Card frozen",
				"/accounts/credit",
			),
		);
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
						<p>
							Card is {frozen ? "frozen" : "active"}. Payments toward your
							balance are always available.
						</p>
						<div>
							<Button variant="secondary" onClick={toggle}>
								{frozen ? "Unfreeze" : "Freeze"} card
							</Button>
						</div>
						{!frozen && (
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
