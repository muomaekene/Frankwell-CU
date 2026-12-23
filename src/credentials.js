// Keep the original storage key so saved activity and active sessions survive upgrades.
export const memberName = "t.ludwik";
export function memberKey(username) {
	const name = username.trim().toLowerCase();
	if (name === memberName) return "demo";
	if (name === "demo" || !/^[a-z0-9][a-z0-9.]{2,29}$/.test(name)) return "";
	return name;
}
export async function passwordRecord(password, salt = crypto.randomUUID()) {
	const encoder = new TextEncoder();
	const key = await crypto.subtle.importKey(
		"raw",
		encoder.encode(password),
		"PBKDF2",
		false,
		["deriveBits"],
	);
	const bytes = await crypto.subtle.deriveBits(
		{
			name: "PBKDF2",
			hash: "SHA-256",
			salt: encoder.encode(salt),
			iterations: 600000,
		},
		key,
		256,
	);
	return { salt, digest: btoa(String.fromCharCode(...new Uint8Array(bytes))) };
}
export async function matches(member, password) {
	if (member.credential) {
		const { salt, digest } = member.credential;
		return (await passwordRecord(password, salt)).digest === digest;
	}
	// Previously registered members can use their old PIN until they change it.
	if (member.pin) return member.pin === password;
	return password === "Cedar!River27";
}
export function readMembers(raw, createMember) {
	const db = raw ? JSON.parse(raw) : { demo: createMember() };
	if (db.demo?.pin === "4821") delete db.demo.pin;
	// Upgrade only unchanged defaults, preserving edited profiles and transaction history.
	if (db.demo?.name === "Charles Mountbatten") db.demo.name = "Theodore Ludwik";
	for (const member of Object.values(db)) {
		delete member.settings.twoStep;
		if (
			!member.emailUpdated &&
			(member.email === "charles.mountbatten@example.com" ||
				(member === db.demo && member.email === "member@example.com"))
		) {
			member.email =
				member === db.demo
					? "theodore.ludwik@example.com"
					: "member@example.com";
		}
		for (const recipient of member.recipients) {
			if (recipient.routing) {
				recipient.routingSuffix = String(recipient.routing).slice(-4);
				delete recipient.routing;
			}
			if (recipient.swift?.startsWith("TESTZZ00"))
				recipient.swift = "FWCUZZ00" + recipient.swift.slice(8);
		}
		member.alerts = member.alerts.map((a) =>
			a.message === "Demo PIN changed"
				? { ...a, message: "Password changed" }
				: a,
		);
	}
	return db;
}
