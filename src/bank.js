import { accounts } from "./data/accounts.js";
import { transactions } from "./data/transactions.js";

export const methods = {
	internal: "Between accounts",
	external: "External transfer",
	ach: "ACH payment",
	wire: "Domestic wire",
	international: "International wire",
	bill: "Pay a bill",
	card: "Pay credit card",
};
export const id = () => crypto.randomUUID();
export const day = (date = new Date()) =>
	new Date(date - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
export const cents = (value) => Math.round(value * 100);
export function parseAmount(value) {
	if (!/^\d{1,9}(\.\d{1,2})?$/.test(value) || Number(value) <= 0)
		throw Error("Enter a positive USD amount with up to two decimal places.");
	return cents(Number(value));
}
export function createMember(name = "Theodore Ludwik", credential) {
	const start = new Date();
	const history = transactions.map((tx) => {
		const date = new Date(start);
		date.setDate(date.getDate() + Number(tx.date.split(" ")[1]) - 9);
		return {
			...tx,
			id: "FW-100" + tx.id,
			date: day(date),
			status: "Completed",
		};
	});
	history.push({
		...history[5],
		id: "FW-1009",
		accountId: "checking",
		merchant: "Transfer to Savings",
		amount: -500,
		type: "debit",
	});
	return {
		name,
		credential,
		email:
			name === "Theodore Ludwik"
				? "theodore.ludwik@example.com"
				: "member@example.com",
		accounts,
		transactions: history.sort((a, b) => b.date.localeCompare(a.date)),
		recipients: [
			{
				id: "r1",
				name: "Jordan Ellis",
				bank: "Oak Valley Bank",
				country: "US",
				number: "2057",
			},
			{
				id: "r2",
				name: "River Energy",
				bank: "Utilities",
				country: "US",
				number: "5931",
				bill: true,
			},
			{
				id: "r3",
				name: "Morgan West",
				bank: "Westbridge",
				country: "UK",
				number: "1076",
			},
		],
		settings: {
			theme: "system",
			dateFormat: "us",
			defaultAccount: "checking",
			transactions: true,
			statements: true,
			device: true,
		},
		alerts: [],
	};
}
export function alertMember(m, message, link = "/settings/security", kind) {
	if (kind && !m.settings[kind]) return m;
	return {
		...m,
		alerts: [{ message, link, id: id(), date: day() }, ...m.alerts].slice(
			0,
			30,
		),
	};
}
export function eligible(method, r) {
	if (method === "bill") return !!r.bill;
	return (
		!r.bill &&
		(method === "international" ? r.country !== "US" : r.country === "US")
	);
}
export function validate(m, p, today = day()) {
	const source = m.accounts.find((a) => a.id === p.from && !a.limit);
	const target = m.accounts.find((a) => a.id === p.to);
	const recipient = m.recipients.find((r) => r.id === p.to);
	if (!source || !Object.hasOwn(methods, p.method))
		throw Error("Select a funding account and method.");
	if (
		p.method === "internal"
			? !target || target.limit || p.from === p.to
			: p.method === "card"
				? !target?.limit
				: !recipient || !eligible(p.method, recipient)
	)
		throw Error("Choose a valid destination.");
	if (!Number.isSafeInteger(p.amount) || p.amount <= 0)
		throw Error("Invalid amount.");
	if (p.amount > cents(source.available))
		throw Error("Insufficient available funds.");
	if (target?.limit && p.amount > -cents(target.balance))
		throw Error("Payment exceeds the outstanding balance.");
	if (
		!/^\d{4}-\d\d-\d\d$/.test(p.date) ||
		!Number.isFinite(Date.parse(p.date)) ||
		new Date(p.date).toISOString().slice(0, 10) !== p.date ||
		p.date < today ||
		p.date > "2099-12-31"
	)
		throw Error("Choose today or a future date through 2099.");
	if (!["Once", "Weekly", "Monthly"].includes(p.frequency))
		throw Error("Invalid frequency.");
	return { source, target, recipient };
}
function nextDate(p) {
	const d = new Date(p.date);
	if (p.frequency === "Weekly") d.setUTCDate(d.getUTCDate() + 7);
	else {
		d.setUTCMonth(d.getUTCMonth() + 2, 0);
		d.setUTCDate(Math.min(p.anchor, d.getUTCDate()));
	}
	return d.toISOString().slice(0, 10);
}
function pending(m, p) {
	const tx = {
		id: p.id,
		accountId: p.from,
		merchant: p.dest,
		category: methods[p.method],
		date: p.date,
		amount: -p.amount / 100,
		type: "debit",
		icon: "swap",
		status: "Pending",
		plan: p,
	};
	return { ...m, transactions: [tx, ...m.transactions] };
}
function settle(m, tx) {
	const p = tx.plan;
	let details;
	try {
		details = validate(m, p, p.date);
	} catch (error) {
		return {
			...m,
			transactions: m.transactions.map((t) =>
				t.id === tx.id ? { ...tx, status: "Failed", reason: error.message } : t,
			),
		};
	}
	const { source, target } = details;
	const updated = m.accounts.map((a) => {
		const delta =
			a.id === source.id ? -p.amount : a.id === target?.id ? p.amount : 0;
		return {
			...a,
			balance: (cents(a.balance) + delta) / 100,
			available: (cents(a.available) + delta) / 100,
		};
	});
	const posted = { ...tx, status: "Completed" };
	const rows = [posted];
	if (target)
		rows.push({
			...posted,
			id: p.id + "-in",
			accountId: target.id,
			merchant: "From " + source.name,
			amount: p.amount / 100,
			type: "credit",
		});
	let result = {
		...m,
		accounts: updated,
		transactions: [...rows, ...m.transactions.filter((t) => t.id !== tx.id)],
	};
	if (p.frequency !== "Once") {
		const date = nextDate(p);
		if (date <= "2099-12-31")
			result = pending(result, { ...p, date, id: id() });
	}
	return result;
}
export function processDue(m, today = day()) {
	while (true) {
		const tx = m.transactions
			.filter((t) => t.status === "Pending" && t.date <= today)
			.sort((a, b) => a.date.localeCompare(b.date))[0];
		if (!tx) return m;
		m = settle(m, tx);
		const status = m.transactions.find((t) => t.id === tx.id).status;
		m = alertMember(
			m,
			tx.category + " · " + tx.merchant + " · " + status,
			"/activity/" + tx.id,
			"transactions",
		);
	}
}
export function submitPayment(m, p, today = day()) {
	if (m.transactions.some((t) => t.id === p.id))
		throw Error("This request has already been submitted.");
	const { target, recipient } = validate(m, p, today);
	const dest =
		target?.name ||
		recipient.name +
			" · " +
			recipient.bank +
			" •" +
			recipient.number +
			" (" +
			recipient.country +
			")";
	const result = pending(m, { ...p, dest, anchor: Number(p.date.slice(-2)) });
	return p.date === today
		? processDue(result, today)
		: alertMember(
				result,
				"Scheduled · " + dest,
				"/activity/" + p.id,
				"transactions",
			);
}
export function cancel(m, id) {
	const t = m.transactions.find((t) => t.id === id);
	if (t?.status !== "Pending")
		throw Error("Only scheduled payments can be cancelled.");
	return alertMember(
		{
			...m,
			transactions: m.transactions.map((tx) =>
				tx === t ? { ...tx, status: "Cancelled" } : tx,
			),
		},
		"Cancelled · " + t.merchant,
		"/activity/" + id,
		"transactions",
	);
}

export function chargeCard(m, amount) {
	const card = m.accounts.find((a) => a.id === "credit");
	if (m.frozen) throw Error("Unfreeze the card to make purchases.");
	const cost = parseAmount(amount);
	if (cost > cents(card.available))
		throw Error("Insufficient available credit.");
	const tx = {
		id: id(),
		merchant: "Cedar Lane Market",
		category: "Card purchase",
		accountId: card.id,
		type: "debit",
		amount: -cost / 100,
		date: day(),
		status: "Completed",
		icon: "shopping",
	};
	const accounts = m.accounts.map((a) =>
		a === card
			? {
					...card,
					balance: (cents(card.balance) - cost) / 100,
					available: (cents(card.available) - cost) / 100,
				}
			: a,
	);
	return alertMember(
		{ ...m, accounts, transactions: [tx, ...m.transactions] },
		"Purchase · Cedar Lane Market",
		"/activity/" + tx.id,
		"transactions",
	);
}
