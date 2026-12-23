import { memberName } from "./credentials.js";

export const phones = ["(212) 555-0148", "(646) 555-0126", "(718) 555-0163"];
// Previous versions stored one formatted US address string per selection.
export function addressParts(value) {
	if (!value || typeof value === "object") return value || {};
	const [street, city, regionPostal = "", country] = value.split(", ");
	const [region, postal] = regionPostal.split(" ");
	return { street, city, region, postal, country };
}

export function formatAddress(value) {
	if (!value) return "";
	if (typeof value === "string") return value;
	const { street, unit, city, region, postal, country } = value;
	return [
		street,
		unit,
		city,
		[region, postal].filter(Boolean).join(" "),
		country,
	]
		.filter(Boolean)
		.join(", ");
}

function readAddress(data, prefix) {
	const get = (field) => (data[prefix + "." + field] || "").trim();
	const address = {
		street: get("street"),
		unit: get("unit"),
		city: get("city"),
		region: get("region"),
		postal: get("postal"),
		country: get("country"),
	};
	const label = prefix === "residence" ? "residential" : "mailing";
	if (!address.street || !address.city || !address.country)
		throw Error("Complete the " + label + " street, city and country.");
	if (
		/^(us|usa|united states|united states of america)$/i.test(address.country)
	) {
		if (!address.region || !/^\d{5}(-\d{4})?$/.test(address.postal))
			throw Error(
				"Enter the " + label + " state and a 5-digit ZIP or ZIP+4 code.",
			);
	}
	return address;
}
export const languages = ["English", "Spanish", "French"];
export const serviceTopics = {
	name: "Request a legal name change",
	correction: "Report incorrect personal information",
	contact: "Contact member services",
};

export function membership(user, joined) {
	// Older local accounts predate registration dates. Do not assign them a made-up join date.
	if (user === memberName) return { suffix: "8294", since: "2021" };
	let value = 0;
	for (const char of user) value = (value * 31 + char.charCodeAt(0)) % 10000;
	return { suffix: String(value).padStart(4, "0"), since: joined?.slice(0, 4) };
}

export function initials(name) {
	const parts = name.trim().split(/\s+/);
	return [parts[0], parts.length > 1 ? parts.at(-1) : ""]
		.map((s) => Array.from(s)[0] || "")
		.join("")
		.toUpperCase();
}

export function profileFor(member) {
	return {
		preferredName: "",
		language: "English",
		mobile: phones[0],
		alternate: "",
		method: "Email",
		residence: "",
		mailing: "",
		electronic: true,
		paperless: true,
		promotions: false,
		correspondence: "English",
		...member.profile,
	};
}

export function saveSection(member, section, data) {
	const profile = profileFor(member);
	switch (section) {
		case "personal":
			profile.preferredName = data.preferredName.trim();
			profile.language = data.language;
			break;
		case "contact":
			if (data.alternate && data.alternate === data.mobile)
				throw Error("Choose a different alternate number.");
			Object.assign(profile, {
				mobile: data.mobile,
				alternate: data.alternate,
				method: data.method,
			});
			return {
				...member,
				profile,
				email: data.email.trim(),
				emailUpdated: true,
			};
		case "addresses":
			profile.residence = readAddress(data, "residence");
			profile.mailing = data.same ? "" : readAddress(data, "mailing");
			break;
		case "communications":
			Object.assign(profile, {
				electronic: !!data.electronic,
				paperless: !!data.paperless,
				promotions: !!data.promotions,
				correspondence: data.correspondence,
			});
			break;
		default:
			throw Error("Unknown profile section.");
	}
	return { ...member, profile };
}
