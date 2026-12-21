import { useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { useBank } from "../../BankContext";
import AuthLayout from "../../components/auth/AuthLayout";
import Button from "../../components/ui/Button";
export default function SignIn({ signup = false }) {
	const { login, user } = useBank();
	const [name, setName] = useState("");
	const [error, setError] = useState("");

	const [busy, setBusy] = useState(false);
	if (user) return <Navigate to="/" replace />;
	async function submit(e) {
		e.preventDefault();
		const data = Object.fromEntries(new FormData(e.currentTarget));
		try {
			if (signup && !data.alias.trim()) throw Error("Choose a display name.");
			setBusy(true);
			await login(
				name.toLowerCase(),
				data.password,
				!!data.remember,
				data.alias?.trim(),
			);
		} catch (err) {
			setError(err.message);
		} finally {
			setBusy(false);
		}
	}
	return (
		<AuthLayout
			title={signup ? "Create your account" : "Sign in to your account"}
			eyebrow="Online banking"
			description="Frankwell is a fictional credit union. Use only credentials created for this app."
		>
			<form onSubmit={submit} className="stack">
				{signup && (
					<label>
						Display name
						<input
							placeholder="Avery Parker"
							name="alias"
							maxLength={42}
							required
						/>
					</label>
				)}
				<label>
					Username
					<input
						placeholder="Enter your username"
						autoComplete="off"
						pattern="[a-zA-Z0-9][a-zA-Z0-9.]{2,29}"
						title="3–30 letters, digits or periods, starting with a letter or digit"
						value={name}
						onChange={(e) => setName(e.target.value)}
						required
					/>
				</label>
				<label>
					Password
					<input
						type="password"
						placeholder={signup ? "Create a password" : "Enter your password"}
						autoComplete={signup ? "new-password" : "off"}
						name="password"
						minLength={signup ? 10 : undefined}
						maxLength={128}
						required
					/>
				</label>
				{signup && <p className="muted">Use at least 10 characters.</p>}

				<label>
					<input type="checkbox" name="remember" /> Remember this device
				</label>
				{error && <p role="alert">{error}</p>}
				<Button disabled={busy}>
					{busy ? "Please wait…" : signup ? "Create account" : "Sign in"}
				</Button>
				<Link className="action" to={signup ? "/sign-in" : "/sign-up"}>
					{signup ? "Back to sign in" : "Create an account"}
				</Link>
			</form>
		</AuthLayout>
	);
}
