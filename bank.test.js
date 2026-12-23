import test from "node:test";
import assert from "node:assert/strict";
import {
	chargeCard,
	createMember,
	parseAmount,
	submitPayment,
	processDue,
	cancel,
	cents,
} from "./src/bank.js";
const today = "2026-01-31";
const base = {
	id: "test",
	from: "checking",
	to: "savings",
	method: "internal",
	amount: 50000,
	frequency: "Once",
	date: today,
};
const send = (patch = {}, m = createMember()) =>
	submitPayment(m, { ...base, ...patch }, today);
const balances = (m) => m.accounts.map((a) => a.balance);
test("internal transfers reconcile and don't mutate the source", () => {
	const m = createMember(),
		result = send({}, m);
	assert.deepEqual(balances(result), [7920.35, 25350, -1264.2]);
	assert.equal(result.transactions.length, m.transactions.length + 2);
	assert.equal(m.accounts[0].available, 8420.35);
	assert.equal(result.transactions[1].plan.id, result.transactions[0].id);
	assert.throws(() => send({}, result));
});
test("amount validation", () => {
	for (const amount of ["0", "-1", "1.001", "1e3", "NaN", "", "0.00"])
		assert.throws(() => parseAmount(amount));
	assert.equal(parseAmount("0.29"), 29);
});
test("invalid instructions leave funds intact", () => {
	for (const patch of [
		{ amount: 842036 },
		{ amount: 0 },
		{ date: "2026-02-30" },
		{ date: "2020-01-01" },
		{ to: "checking" },
		{ from: "credit" },
		{ to: "r1" },
		{ method: "ach", to: "r3" },
		{ method: "bill", to: "r1" },
		{ method: "card", to: "credit", amount: 126421 },
	])
		assert.throws(() => send(patch));
});
for (const method of ["wire", "ach", "external", "international", "bill"])
	test(method + " debits only the source", () => {
		const result = send({
			method,
			to: method === "bill" ? "r2" : method === "international" ? "r3" : "r1",
			amount: 1,
		});
		assert.deepEqual(balances(result), [8420.34, 24850, -1264.2]);
		assert.equal(result.accounts[0].available, 8420.34);
	});
test("card payoff restores available credit", () => {
	const m = send({ method: "card", to: "credit", amount: 126420 });
	assert.equal(m.accounts[2].available, 10000);
	assert.equal(m.accounts[2].balance, 0);
});
test("pending funds remain available, cancellation stops repeats", () => {
	const m = send({ date: "2026-02-01", frequency: "Weekly" });
	assert.deepEqual(balances(m), balances(createMember()));
	const result = processDue(cancel(m, "test"), "2026-03-01");
	assert.equal(result.transactions[0].status, "Cancelled");
	assert.deepEqual(balances(result), balances(m));
});
test("month-end catch-up maintains original day and is idempotent", () => {
	const m = processDue(send({ frequency: "Monthly" }), "2026-03-31");
	assert.equal(m.transactions[0].date, "2026-04-30");
	assert.equal(m.accounts[0].balance, 6920.35);
	assert.ok(m.transactions.some((t) => t.date === "2026-02-28"));
	assert.equal(processDue(m, "2026-03-31"), m);
});
test("weekly series stops when funds run out", () => {
	const m = processDue(
		send({ amount: 400000, frequency: "Weekly" }),
		"2026-02-28",
	);
	assert.equal(cents(m.accounts[0].available), 42035);
	assert.equal(m.transactions[0].status, "Failed");
	assert.ok(!m.transactions.some((t) => t.status === "Pending"));
});

test("card freeze blocks purchases but allows payments", () => {
	const m = chargeCard(createMember(), "10.10");
	assert.equal(m.accounts[2].available, 8725.7);
	assert.throws(() => chargeCard(m, "9000"));
	const frozen = { ...m, frozen: true };
	assert.throws(() => chargeCard(frozen, "10"));
	assert.equal(
		send({ to: "credit", method: "card", amount: 1010 }, frozen).accounts[2]
			.available,
		8735.8,
	);
});

import {
	memberKey,
	readMembers,
	matches,
	passwordRecord,
} from "./src/credentials.js";
test("member alias retains balances and replaces original PIN", async () => {
	const previous = {
		...send(),
		name: "Charles Mountbatten",
		email: "charles.mountbatten@example.com",
		settings: { twoStep: true, theme: "dark" },
		pin: "4821",
		alerts: [{ message: "Demo PIN changed" }],
	};
	const db = readMembers(JSON.stringify({ demo: previous }), createMember);
	const member = db[memberKey("T.Ludwik")];
	assert.equal(member.name, "Theodore Ludwik");
	assert.equal(member.email, "theodore.ludwik@example.com");
	assert.deepEqual(member.settings, { theme: "dark" });
	assert.equal(member.accounts[0].balance, 7920.35);
	assert.equal(member.alerts[0].message, "Password changed");
	assert.equal(await matches(member, "4821"), false);
	assert.equal(await matches(member, "Cedar!River27"), true);
	assert.equal(memberKey("demo"), "");
});
test("custom passwords supersede both initial credentials and legacy PINs", async () => {
	assert.ok(await matches({ pin: "1278" }, "1278"));
	const record = { credential: await passwordRecord("Acorn-Bay-22") };
	assert.ok(await matches(record, "Acorn-Bay-22"));
	assert.equal(await matches(record, "Cedar!River27"), false);
	assert.equal(await matches(record, "1278"), false);
});

import { recipientRecord, accountExample } from "./src/recipient.js";
const domestic = {
	kind: "bank",
	name: "Jordan",
	bank: "Oak Valley",
	account: "0000000123",
	confirmAccount: "0000000123",
	routing: "000000001",
	accountType: "Savings",
};
test("domestic recipients keep leading zeroes and only store the suffix", () => {
	const r = recipientRecord(domestic, "r4");
	assert.equal(r.number, "0123");
	assert.equal(r.accountType, "Savings");
	assert.ok(!JSON.stringify(r).includes(domestic.account));
	const m = createMember();
	for (const method of ["wire", "ach"])
		assert.equal(
			send({ method, to: r.id }, { ...m, recipients: [r] }).transactions[0]
				.status,
			"Completed",
		);
});
test("invalid routing, unsupported account numbers and mismatched confirmation are rejected", () => {
	for (const patch of [
		{ routing: "12345678" },
		{ routing: "1234567890" },
		{ routing: "12A456789" },
		{ routing: "000000000" },
		...["12345", "012345678901234567", "ABC123456", "000000"].map(
			(account) => ({ account, confirmAccount: account }),
		),
		{ confirmAccount: "0000001234" },
		{ accountType: "Credit" },
	])
		assert.throws(() => recipientRecord({ ...domestic, ...patch }, "r4"));
});
test("international and biller records omit domestic bank fields", () => {
	for (const kind of ["bill", "international"]) {
		const account = accountExample(kind);
		const data = {
			...domestic,
			account,
			confirmAccount: account,
			kind,
			country: "gb",
			swift: "FWCUZZ00",
		};
		const r = recipientRecord(data, "r4");
		assert.equal(r.routing, undefined);
		assert.equal(r.bill, kind === "bill");
		if (!r.bill) {
			assert.equal(r.country, "GB");
			assert.throws(() => recipientRecord({ ...data, swift: "bad" }, "r4"));
		}
	}
});

test("typed routing and domestic account lengths retain suffixes only", () => {
	for (const account of ["010023", "1234567890", "01234567890123456"]) {
		const r = recipientRecord(
			{ ...domestic, account, confirmAccount: account, routing: "001230078" },
			"saved",
		);
		assert.equal(r.number, account.slice(-4));
		assert.equal(r.routingSuffix, "0078");
		assert.equal(r.routing, undefined);
		assert.equal(r.account, undefined);
		const edit = { ...domestic, account: "", confirmAccount: "", routing: "" };
		assert.deepEqual(recipientRecord(edit, "saved", r), r);
		assert.throws(() =>
			recipientRecord({ ...edit, routing: "001230078" }, "saved", r),
		);
	}
});
test("stored routing is masked and user-entered email survives reload", () => {
	const member = {
		...createMember(),
		emailUpdated: true,
		email: "member@example.com",
		recipients: [{ routing: "001230078" }],
	};
	const saved = readMembers(
		JSON.stringify({ demo: member }),
		createMember,
	).demo;
	assert.equal(saved.email, member.email);
	assert.deepEqual(saved.recipients, [{ routingSuffix: "0078" }]);
});

import {
	profileFor,
	membership,
	initials,
	phones,
	formatAddress,
	addressParts,
	saveSection,
} from "./src/profile.js";
test("profile fallback works for existing members", () => {
	assert.deepEqual(membership("t.ludwik"), { suffix: "8294", since: "2021" });
	assert.equal(membership("avery", "2026-10-01").since, "2026");
	assert.equal(initials("Theodore Ludwik"), "TL");
	assert.equal(initials("Avery"), "A");
	assert.equal(profileFor(createMember()).mailing, "");
});
test("independent edits preserve identity, contact, balances and alerts", () => {
	const m = createMember();
	const personal = saveSection(m, "personal", {
		preferredName: " Theo ",
		language: "English",
	});
	const contact = saveSection(personal, "contact", {
		mobile: phones[0],
		alternate: phones[1],
		email: "theo@example.com",
		method: "Phone call",
	});
	const prefs = saveSection(contact, "communications", {
		promotions: "on",
		correspondence: "French",
	});
	assert.equal(prefs.name, m.name);
	assert.equal(prefs.profile.preferredName, "Theo");
	assert.equal(prefs.email, "theo@example.com");
	assert.equal(prefs.profile.electronic, false);
	assert.equal(prefs.profile.promotions, true);
	assert.deepEqual(prefs.settings, m.settings);
	assert.deepEqual(prefs.accounts, m.accounts);
	assert.throws(() =>
		saveSection(m, "contact", { mobile: phones[0], alternate: phones[0] }),
	);
});
const home = {
	"residence.street": " 18 Linden Walk ",
	"residence.city": "Boston",
	"residence.region": "MA",
	"residence.postal": "02108",
	"residence.country": "US",
};
test("mailing address can be separate or follow the residence", () => {
	const separate = saveSection(createMember(), "addresses", {
		...home,
		"mailing.street": "42 Willow Terrace",
		"mailing.unit": "Suite 2",
		"mailing.city": "London",
		"mailing.postal": "SW1A 1AA",
		"mailing.country": "United Kingdom",
	});
	assert.equal(
		formatAddress(separate.profile.mailing),
		"42 Willow Terrace, Suite 2, London, SW1A 1AA, United Kingdom",
	);
	const linked = saveSection(separate, "addresses", { ...home, same: "on" });
	assert.equal(linked.profile.mailing, "");
	assert.equal(
		formatAddress(linked.profile.residence),
		"18 Linden Walk, Boston, MA 02108, US",
	);
});
test("old address selections populate editable fields", () => {
	const old = "7 Orchard Mews, Boston, MA 02108, United States";
	assert.equal(addressParts(old).postal, "02108");
	assert.equal(formatAddress(addressParts(old)), old);
	assert.equal(profileFor(createMember()).residence, "");
});
test("incomplete addresses are rejected without changing the profile", () => {
	const member = createMember();
	for (const changes of [
		{ "residence.city": "   " },
		{ "residence.postal": "123" },
		{ "residence.region": "" },
		{ same: false },
	]) {
		assert.throws(() =>
			saveSection(member, "addresses", { ...home, same: true, ...changes }),
		);
	}
	assert.equal(member.profile, undefined);
});
