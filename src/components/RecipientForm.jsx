import { useState } from "react";
import {
	accountExample,
	recipientKind,
	recipientRecord,
	accountPattern,
	routingPattern,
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
	const domestic = kind === "bank";
	const keepExisting = domestic && editing && original === kind;
	const initial =
		!domestic && editing && kind === original
			? accountExample(kind, editing.number)
			: "";
	function save(e) {
		e.preventDefault();
		try {
			const entry = recipientRecord(
				Object.fromEntries(new FormData(e.currentTarget)),
				editing?.id || id(),
				editing,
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
				This browser-only form cannot send funds. Use made-up numbers only. For
				US accounts, only the last four digits of each number are saved.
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
							<input
								type="text"
								inputMode="numeric"
								autoComplete="off"
								name="routing"
								required={!keepExisting}
								pattern={routingPattern}
								placeholder="9 digits"
								title="Enter exactly 9 digits, including leading zeros."
							/>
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
						required={!keepExisting}
						inputMode={kind === "bank" ? "numeric" : "text"}
						defaultValue={initial}
						pattern={domestic ? accountPattern : undefined}
						title={domestic ? "Enter 6 to 17 digits." : undefined}
						maxLength={domestic ? undefined : accountExample(kind).length}
						placeholder={domestic ? "6–17 digits" : accountExample(kind)}
						aria-describedby="account-hint"
					/>
				</label>
				<p id="account-hint" className="muted">
					{domestic
						? keepExisting
							? "Leave all three number fields blank to keep the account ending in " +
								editing.number +
								", or re-enter all three to replace it."
							: "Enter 6 to 17 digits, including any leading zeros."
						: "Use " + accountExample(kind, "") + " followed by four digits."}
				</p>
				<label>
					Confirm {label.toLowerCase()}
					<input
						required={!keepExisting}
						name="confirmAccount"
						defaultValue={initial}
						inputMode={kind === "bank" ? "numeric" : "text"}
						pattern={domestic ? accountPattern : undefined}
						title={domestic ? "Enter 6 to 17 digits." : undefined}
						maxLength={domestic ? undefined : accountExample(kind).length}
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
