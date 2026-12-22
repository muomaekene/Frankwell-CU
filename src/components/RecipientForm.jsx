import { useState } from "react";
import {
	accountExample,
	recipientKind,
	recipientRecord,
	routingOptions,
} from "../recipient";
import { id } from "../bank";
import Button from "./ui/Button";

export default function RecipientForm({ editing, onSave, onCancel }) {
	const original = recipientKind(editing);
	const [kind, setKind] = useState(original);
	const [error, setError] = useState("");
	const bill = kind === "bill",
		international = kind === "international";
	const label = bill
		? "Billing account number"
		: international
			? "Account number / IBAN"
			: "Account number";
	const initial =
		editing && kind === original ? accountExample(kind, editing.number) : "";
	function save(e) {
		e.preventDefault();
		try {
			const entry = recipientRecord(
				Object.fromEntries(new FormData(e.currentTarget)),
				editing?.id || id(),
			);
			onSave(entry);
		} catch (err) {
			setError(err.message);
		}
	}
	return (
		<form className="panel stack" autoComplete="off" onSubmit={save}>
			<h2>
				{editing ? "Edit" : "Add"} {bill ? "biller" : "recipient"}
			</h2>
			<p className="notice">
				Incorrect or incomplete recipient details can cause rejections,
				investigation holds, return delays, or intermediary/bank fees.
			</p>
			<label>
				Type
				<select
					name="kind"
					value={kind}
					onChange={(e) => {
						setKind(e.target.value);
						setError("");
					}}
				>
					<option value="bank">US bank account · ACH and domestic wire</option>
					<option value="international">International wire</option>
					<option value="bill">Biller</option>
				</select>
			</label>
			<label>
				{bill ? "Biller name" : "Account holder"}
				<input
					name="name"
					required
					maxLength={40}
					defaultValue={editing?.name}
					placeholder={bill ? "River Energy" : "Jordan Ellis"}
				/>
			</label>
			<label>
				{bill ? "Service" : "Bank name"}
				<input
					name="bank"
					required
					maxLength={40}
					defaultValue={editing?.bank}
					placeholder={bill ? "Utilities" : "Oak Valley Bank"}
				/>
			</label>
			<div className="stack" key={kind}>
				{kind === "bank" && (
					<div className="grid sm:grid-cols-2 gap-4">
						<label>
							Routing number
							<select
								required
								name="routing"
								defaultValue={editing?.routing || ""}
							>
								<option disabled value="">
									Select routing number
								</option>
								{routingOptions.map((n) => (
									<option key={n}>{n}</option>
								))}
							</select>
						</label>
						<label>
							Account type
							<select name="accountType" defaultValue={editing?.accountType}>
								<option>Checking</option>
								<option>Savings</option>
							</select>
						</label>
					</div>
				)}
				{international && (
					<div className="grid sm:grid-cols-2 gap-4">
						<label>
							Country code
							<input
								required
								name="country"
								placeholder="GB"
								maxLength={2}
								defaultValue={original === kind ? editing?.country : ""}
							/>
						</label>
						<label>
							SWIFT / BIC
							<input
								name="swift"
								required
								maxLength={11}
								defaultValue={editing?.swift || "FWCUZZ00"}
							/>
						</label>
					</div>
				)}
				<label>
					{label}
					<input
						name="account"
						required
						inputMode={kind === "bank" ? "numeric" : "text"}
						defaultValue={initial}
						maxLength={accountExample(kind).length}
						placeholder={accountExample(kind)}
						aria-describedby="account-hint"
					/>
				</label>
				<p id="account-hint" className="muted">
					Enter your 10-digit bank account number. The account name must match
					the name on your profile.
				</p>
				<label>
					Confirm {label.toLowerCase()}
					<input
						required
						name="confirmAccount"
						defaultValue={initial}
						inputMode={kind === "bank" ? "numeric" : "text"}
						maxLength={accountExample(kind).length}
					/>
				</label>
			</div>
			{error && <p role="alert">{error}</p>}
			<div>
				<Button>Save {bill ? "biller" : "recipient"}</Button>{" "}
				{editing && (
					<Button type="button" variant="ghost" onClick={onCancel}>
						Cancel
					</Button>
				)}
			</div>
		</form>
	);
}
