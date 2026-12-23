import {
	matches,
	memberName,
	memberKey,
	passwordRecord,
	readMembers,
} from "./credentials";
import { createContext, useContext, useState, useEffect } from "react";
import { createMember, alertMember, processDue, day } from "./bank";
const Bank = createContext(null);
export const useBank = () => useContext(Bank);
const key = "frankwell.demo.v1",
	session = key + ".user";
function load() {
	const raw = localStorage.getItem(key);
	return readMembers(raw, createMember);
}
function current() {
	return sessionStorage.getItem(session) || localStorage.getItem(session);
}
function snapshot() {
	const db = load(),
		user = current();
	return { db, user: Object.hasOwn(db, user || "") ? user : null };
}
function save(db) {
	localStorage.setItem(key, JSON.stringify(db));
}
export default function BankProvider({ children }) {
	const [{ db, user }, setState] = useState(snapshot);
	const member = user ? db[user] : null;
	const settings = member?.settings || {};
	function logout() {
		sessionStorage.removeItem(session);
		localStorage.removeItem(session);
		setState(snapshot());
	}
	async function login(input, password, remember, registerName) {
		const username = memberKey(input);
		if (!username) throw Error("Enter a valid username.");
		const initial = load();
		const existing = Object.hasOwn(initial, username)
			? initial[username]
			: null;
		const credential = registerName ? await passwordRecord(password) : null;
		if (!registerName && (!existing || !(await matches(existing, password))))
			throw Error("Check your username and password.");
		const data = load();
		if (registerName) {
			if (Object.hasOwn(data, username)) throw Error("This username is taken.");
			data[username] = {
				...createMember(registerName, credential),
				joined: day(),
			};
		} else if (
			data[username]?.credential?.digest !== existing.credential?.digest ||
			data[username]?.pin !== existing.pin
		)
			throw Error("Account changed. Sign in again.");
		data[username] = processDue(
			alertMember(data[username], "Signed in on this browser"),
		);
		save(data);
		(remember ? localStorage : sessionStorage).setItem(session, username);
		setState(snapshot());
	}
	function update(change) {
		const data = load();
		if (!user || current() !== user || !data[user])
			throw Error("Session changed. Please refresh.");
		const next = change(data[user]);
		if (next === data[user]) return;
		save({ ...data, [user]: next });
		setState(snapshot());
	}
	async function changePassword(currentPassword, next) {
		if (!(await matches(member, currentPassword)))
			throw Error("Incorrect current password.");
		const credential = await passwordRecord(next);
		update(({ pin, ...m }) =>
			alertMember({ ...m, credential }, "Password changed"),
		);
	}
	function configure(patch) {
		update((m) => ({ ...m, settings: { ...m.settings, ...patch } }));
	}
	useEffect(() => {
		const sync = () => setState(snapshot());
		window.addEventListener("storage", sync);
		return () => window.removeEventListener("storage", sync);
	}, []);
	useEffect(() => {
		if (!user) return;
		function tick() {
			if (current() !== user) {
				setState(snapshot());
				return;
			}
			update((m) => {
				let result = processDue(m);
				const month = day().slice(0, 7);
				if (result.lastMonth !== month) {
					result = alertMember(
						{ ...result, lastMonth: month },
						"Account statements updated",
						"/statements",
						"statements",
					);
				}
				return result;
			});
		}
		tick();
		const timer = setInterval(tick, 30000);
		return () => clearInterval(timer);
	}, [user]);
	useEffect(() => {
		const system = matchMedia("(prefers-color-scheme: dark)");
		const apply = () =>
			document.documentElement.classList.toggle(
				"night",
				settings.theme === "dark" ||
					(settings.theme === "system" && system.matches),
			);
		apply();
		system.addEventListener("change", apply);
		document.documentElement.classList.toggle("still", !!settings.reduceMotion);
		return () => system.removeEventListener("change", apply);
	}, [settings.theme, settings.reduceMotion]);
	const accounts = member?.accounts.map((a, i) =>
		settings.showAccountNumbers
			? { ...a, number: "703914" + i + a.number.slice(-4) }
			: a,
	);
	const formatDate = (d) =>
		new Date(d + "T12:00:00").toLocaleDateString(
			settings.dateFormat === "international" ? "en-GB" : "en-US",
			{ month: "2-digit", day: "2-digit", year: "numeric" },
		);
	return (
		<Bank.Provider
			value={{
				...member,
				user: user === "demo" ? memberName : user,
				changePassword,
				login,
				logout,
				update,
				configure,
				accounts,
				formatDate,
			}}
		>
			{children}
		</Bank.Provider>
	);
}
