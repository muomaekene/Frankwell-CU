// Only reserved identifiers are accepted. Stored accounts keep the suffix.
export const routingOptions = [
	"021000021",
	"053000196",
	"121000248",
	"124003116",
];
export function recipientKind(r) {
	if (r?.bill) return "bill";
	return r && r.country !== "US" ? "international" : "bank";
}
export function accountExample(kind, suffix = "1234") {
	return (
		{ bank: "000000", international: "ZZ00FWCU0000", bill: "BILL-" }[kind] +
		suffix
	);
}
export function recipientRecord(data, id) {
	const { kind, account, confirmAccount, routing, accountType } = data;
	const number = account.slice(-4);
	if (
		!["bill", "bank", "international"].includes(kind) ||
		!/^\d{4}$/.test(number) ||
		account !== accountExample(kind, number)
	)
		throw Error("Use the account format shown below the field.");
	if (account !== confirmAccount)
		throw Error("The account numbers don’t match.");
	const entry = {
		id,
		kind,
		bill: kind === "bill",
		name: data.name.trim(),
		bank: data.bank.trim(),
		country: "US",
		number,
	};
	if (!entry.name || !entry.bank) throw Error("Enter a name and institution.");
	if (kind === "bank") {
		if (
			!routingOptions.includes(routing) ||
			!["Checking", "Savings"].includes(accountType)
		)
			throw Error("Choose a routing number and account type.");
		Object.assign(entry, { routing, accountType });
	}
	if (kind === "international") {
		const country = data.country.trim().toUpperCase();
		if (!/^[A-Z]{2}$/.test(country) || country === "US")
			throw Error("Enter a two-letter country code outside the US.");
		if (!/^FWCUZZ00([A-Z0-9]{3})?$/.test(data.swift))
			throw Error("Use FWCUZZ00 with an optional three-character branch code.");
		Object.assign(entry, { country, swift: data.swift });
	}
	return entry;
}
