import { useState } from "react";
import { useBank } from "../../BankContext";
import Button from "../../components/ui/Button";
import { createMember } from "../../bank";
export default function ProfileSettings() {
	const { name, email, update, user } = useBank();
	const [message, setMessage] = useState("");
	function save(e) {
		e.preventDefault();
		const data = new FormData(e.currentTarget);
		update((m) => ({
			...m,
			name: data.get("name").trim(),
			email: data.get("email"),
		}));
		setMessage("Changes saved");
	}
	return (
		<div className="stack">
			<form
				key={name + email}
				onSubmit={save}
				onChange={() => setMessage("")}
				className="panel stack"
			>
				<h2>Profile · {user}</h2>
				<p className="muted">
					Enter your correct email address and we'll use it to send important
					updates.
				</p>
				<label>
					Display name
					<input
						name="name"
						required
						pattern=".*\S.*"
						maxLength="42"
						defaultValue={name}
					/>
				</label>
				<label>
					Email address
					<input
						type="email"
						name="email"
						required
						pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
						defaultValue={email}
					/>
				</label>
				<div>
					<Button>Save changes</Button>
				</div>
				<p role="status">{message}</p>
			</form>
			<div className="panel stack">
				<h2>Restore account defaults</h2>
				<p>
					Restore this member’s original balances, history, recipients and
					preferences. Your profile and password are kept.
				</p>
				<div>
					<Button
						variant="secondary"
						onClick={() => {
							if (
								confirm(
									"Restore the original account balances and erase all scheduled payments?",
								)
							) {
								update((m) => ({
									...createMember(name, m.credential),
									pin: m.pin,
									email,
								}));
								setMessage("Account defaults restored");
							}
						}}
					>
						Restore defaults
					</Button>
				</div>
			</div>
		</div>
	);
}
