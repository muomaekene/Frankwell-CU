import { useState } from "react";
import { Link } from "react-router-dom";
import {
	UserCircle,
	AddressBook,
	House,
	EnvelopeSimple,
	PencilSimple,
	Lifebuoy,
} from "@phosphor-icons/react";
import { useBank } from "../../BankContext";
import Button from "../../components/ui/Button";
import {
	addressParts,
	formatAddress,
	phones,
	languages,
	serviceTopics,
	profileFor,
	saveSection,
	initials,
	membership,
} from "../../profile";

function Section({ title, section, icon: Icon, rows, children }) {
	const { update } = useBank();
	const [editing, setEditing] = useState(false);
	const [message, setMessage] = useState("");
	const [error, setError] = useState("");
	function save(e) {
		e.preventDefault();
		const data = Object.fromEntries(new FormData(e.currentTarget));
		try {
			update((m) => saveSection(m, section, data));
			setEditing(false);
			setMessage("Changes saved");
		} catch (err) {
			setError(err.message);
		}
	}
	return (
		<section className="panel stack" aria-labelledby={section}>
			<div className="flex items-center gap-3">
				<Icon size={23} weight="duotone" className="text-[#397747] shrink-0" />
				<h2 id={section} className="flex-1 text-base">
					{title}
				</h2>
				{!editing && (
					<button
						className="action inline-flex items-center gap-1 py-2"
						aria-label={"Edit " + title}
						onClick={() => {
							setMessage("");
							setError("");
							setEditing(true);
						}}
					>
						<PencilSimple size={16} /> Edit
					</button>
				)}
			</div>
			{editing ? (
				<form
					className="stack border-t border-gray-100 pt-4"
					onSubmit={save}
					onChange={() => setError("")}
				>
					{children}
					{error && <p role="alert">{error}</p>}
					<div className="flex gap-2 flex-wrap">
						<Button type="submit">Save changes</Button>
						<Button
							variant="secondary"
							type="button"
							onClick={() => setEditing(false)}
						>
							Cancel
						</Button>
					</div>
				</form>
			) : (
				<dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 border-t border-gray-100 pt-4">
					{rows.map(([label, value]) => (
						<div key={label} className="min-w-0">
							<dt className="text-xs font-600 text-gray-500">{label}</dt>
							<dd className="mt-1 font-700">{value || "Not set"}</dd>
						</div>
					))}
				</dl>
			)}
			{message && (
				<p role="status" className="action">
					{message}
				</p>
			)}
		</section>
	);
}

function Choice({ label, name, value, options, optional = false }) {
	return (
		<label>
			{label}
			<select name={name} defaultValue={value} required={!optional}>
				{optional && <option value="">None</option>}
				{options.map((option) => (
					<option key={option}>{option}</option>
				))}
			</select>
		</label>
	);
}

function AddressFields({ prefix, title, value, disabled = false }) {
	const parts = addressParts(value);
	return (
		<fieldset hidden={disabled} disabled={disabled} className="min-w-0">
			<legend className="mb-4 font-800">{title}</legend>
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
				{[
					["street", "Street address", "House number and street", true],
					[
						"unit",
						"Apartment, suite or unit (optional)",
						"Unit or floor",
						false,
					],
					["city", "City or town", "City", true],
					["region", "State, province or region", "State or region", false],
					["postal", "ZIP or postal code", "Postal code", false],
					["country", "Country", "Country name", true],
				].map(([key, label, placeholder, required]) => (
					<label
						key={key}
						className={
							key === "street" || key === "unit" ? "sm:col-span-2" : ""
						}
					>
						{label}
						<input
							name={prefix + "." + key}
							type="text"
							autoComplete="off"
							defaultValue={parts[key] || ""}
							required={required}
							pattern={required ? ".*\\S.*" : undefined}
							maxLength={key === "postal" ? 16 : 100}
							placeholder={placeholder}
						/>
					</label>
				))}
			</div>
		</fieldset>
	);
}

function Addresses({ profile }) {
	const [same, setSame] = useState(!profile.mailing);
	return (
		<>
			<p className="muted">
				Use example addresses only. Entries stay in this browser and do not
				change mail delivery. US addresses require a state and ZIP code.
			</p>
			<AddressFields
				title="Residential address"
				prefix="residence"
				value={profile.residence}
			/>
			<label className="border-t border-gray-100 pt-4">
				<input
					className="mr-2"
					type="checkbox"
					name="same"
					checked={same}
					onChange={(e) => setSame(e.target.checked)}
				/>
				Mailing address is the same as residential address
			</label>
			<AddressFields
				title="Mailing address"
				prefix="mailing"
				value={profile.mailing}
				disabled={same}
			/>
		</>
	);
}

function MemberServices() {
	const { update, serviceDraft } = useBank();
	const [message, setMessage] = useState("");
	function change(topic) {
		try {
			update((m) => ({ ...m, serviceDraft: topic }));
			setMessage(
				topic
					? "Draft saved on this device. Nothing has been sent."
					: "Draft discarded.",
			);
		} catch (error) {
			setMessage(error.message);
		}
	}
	return (
		<section className="panel stack">
			<h2 className="flex items-center gap-3 text-base">
				<Lifebuoy size={23} className="text-[#397747]" weight="duotone" />
				Member services
			</h2>
			<p className="muted">Save a request topic for later.</p>
			<form
				className="stack"
				key={serviceDraft || "empty"}
				onSubmit={(e) => {
					e.preventDefault();
					change(new FormData(e.currentTarget).get("topic"));
				}}
			>
				<label>
					Request topic
					<select
						required
						name="topic"
						defaultValue={serviceDraft || ""}
						onChange={() => setMessage("")}
					>
						<option value="" disabled>
							Select a topic
						</option>
						{Object.entries(serviceTopics).map(([key, label]) => (
							<option key={key} value={key}>
								{label}
							</option>
						))}
					</select>
				</label>
				{serviceDraft && (
					<p className="notice">Saved draft · {serviceTopics[serviceDraft]}</p>
				)}
				<div className="flex gap-2 flex-wrap">
					<Button variant="secondary">
						{serviceDraft ? "Update draft" : "Save draft"}
					</Button>
					{serviceDraft && (
						<Button type="button" variant="ghost" onClick={() => change(null)}>
							Discard draft
						</Button>
					)}
				</div>
			</form>
			{message && <p role="status">{message}</p>}
			<Link to="/help" className="action">
				Visit Help & Support →
			</Link>
		</section>
	);
}

const delivery = [
	["electronic", "Electronic statements"],
	["paperless", "Paperless correspondence"],
	["promotions", "Product news and offers"],
];

export default function ProfileSettings() {
	const member = useBank();
	const { name, email, user, joined } = member;
	const p = profileFor(member);
	const { suffix, since } = membership(user, joined);
	return (
		<div className="stack">
			<section className="panel flex flex-wrap items-center gap-4">
				<span
					aria-hidden="true"
					className="flex size-16 shrink-0 items-center justify-center rounded-full bg-[#cce9d3] text-xl font-800 text-[#285d36]"
				>
					{initials(name)}
				</span>
				<div className="flex-1 min-w-36">
					<h2 className="text-xl tracking-tight">{name}</h2>
					<p className="muted mt-1">
						Member ID •••• {suffix}
						{since && " · Member since " + since}
					</p>
				</div>
				<span className="rounded-full bg-[#edf7ef] px-3 py-1 text-xs font-800 text-[#397747]">
					Active
				</span>
			</section>

			<Section
				section="personal"
				title="Personal information"
				icon={UserCircle}
				rows={[
					["Full name", name],
					["Username", user],
					["Preferred name", p.preferredName || name],
					["Preferred language", p.language],
				]}
			>
				<label>
					Preferred name
					<input
						name="preferredName"
						maxLength={42}
						defaultValue={p.preferredName}
						placeholder={name}
					/>
				</label>
				<p className="muted">
					This is how we greet you. Leave it blank to use your full name.
				</p>
				<Choice
					name="language"
					label="Preferred language for member services"
					options={languages}
					value={p.language}
				/>
			</Section>
			<Section
				section="contact"
				title="Contact information"
				icon={AddressBook}
				rows={[
					["Email address", email],
					["Mobile number", p.mobile],
					["Alternate number", p.alternate],
					["Preferred contact method", p.method],
				]}
			>
				<label>
					Email address
					<input
						name="email"
						type="email"
						required
						autoComplete="email"
						maxLength={254}
						defaultValue={email}
					/>
				</label>

				<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
					<Choice
						name="mobile"
						label="Mobile number"
						value={p.mobile}
						options={phones}
					/>
					<Choice
						name="alternate"
						label="Alternate number"
						value={p.alternate}
						options={phones}
						optional
					/>
				</div>
				<Choice
					name="method"
					label="Preferred contact method"
					value={p.method}
					options={["Email", "Phone call", "Text message"]}
				/>
			</Section>
			<Section
				section="addresses"
				title="Addresses"
				icon={House}
				rows={[
					["Residential address", formatAddress(p.residence)],
					[
						"Mailing address",
						formatAddress(p.mailing) ||
							(p.residence ? "Same as residential address" : ""),
					],
				]}
			>
				<Addresses profile={p} />
			</Section>
			<Section
				section="communications"
				title="Communication preferences"
				icon={EnvelopeSimple}
				rows={[
					...delivery.map(([key, label]) => [label, p[key] ? "On" : "Off"]),
					["Correspondence language", p.correspondence],
				]}
			>
				{delivery.map(([key, label]) => (
					<label key={key}>
						<input
							type="checkbox"
							className="mr-2"
							name={key}
							defaultChecked={p[key]}
						/>
						{label}
					</label>
				))}
				<Choice
					name="correspondence"
					label="Correspondence language"
					value={p.correspondence}
					options={languages}
				/>
				<p className="muted">
					These preferences do not affect account alerts.{" "}
					<Link className="action" to="/settings/notifications">
						Manage alerts →
					</Link>
				</p>
			</Section>
			<MemberServices />
		</div>
	);
}
