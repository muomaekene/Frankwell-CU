// Domestic identifiers are format-checked locally. Never persist full numbers.
export const accountPattern = "[0-9]{6,17}";
export const routingPattern = "[0-9]{9}";
const accountDigits = new RegExp("^" + accountPattern + "$");
const routingDigits = new RegExp("^" + routingPattern + "$");
export function recipientKind(r) {
	if (r?.bill) return "bill";
	return r && r.country !== "US" ? "international" : "bank";
}
export function accountExample(kind, suffix = "1234") {
	return (
		{ bank: "123456", international: "ZZ00FWCU0000", bill: "BILL-" }[kind] +
		suffix
	);
}
export function recipientRecord(data, id, previous) {
	const { kind, account, confirmAccount, routing, accountType } = data;
	const keepExisting =
		kind === "bank" &&
		previous?.id === id &&
		recipientKind(previous) === "bank" &&
		!account &&
		!confirmAccount &&
		!routing;
	if (!["bill", "bank", "international"].includes(kind))
		throw Error("Choose a recipient type.");
	const number = keepExisting ? previous.number : account?.slice(-4);
	if (kind === "bank") {
		if (!keepExisting) {
			if (!routingDigits.test(routing) || /^0+$/.test(routing))
				throw Error("Enter a nine-digit routing number.");
			if (!accountDigits.test(account) || /^0+$/.test(account))
				throw Error("Enter an account number with 6 to 17 digits.");
		}
	} else if (
		!/^\d{4}$/.test(number) ||
		account !== accountExample(kind, number)
	) {
		throw Error("Use the account format shown below the field.");
	}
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
		if (!["Checking", "Savings"].includes(accountType))
			throw Error("Choose an account type.");
		entry.accountType = accountType;
		const suffix = keepExisting
			? previous.routingSuffix || previous.routing?.slice(-4)
			: routing.slice(-4);
		if (suffix) entry.routingSuffix = suffix;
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
