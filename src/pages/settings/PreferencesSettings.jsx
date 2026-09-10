import { useState } from "react";
import { Monitor, Sun, Moon, Globe, Eye, Person } from "@phosphor-icons/react";
import Card from "../../components/ui/Card";

function SelectField({ label, value, onChange, children }) {
	return (
		<div>
			<label className="mb-2 block text-xs font-800 text-gray-600">
				{label}
			</label>

			<select
				value={value}
				onChange={onChange}
				className="w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-700 text-gray-700 outline-none transition focus:border-[#8fc79b]"
			>
				{children}
			</select>
		</div>
	);
}

function Toggle({ enabled, onChange }) {
	return (
		<button
			type="button"
			onClick={onChange}
			aria-pressed={enabled}
			className={`relative h-6 w-11 shrink-0 rounded-full transition ${
				enabled ? "bg-[#79b887]" : "bg-gray-200"
			}`}
		>
			<span
				className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition ${
					enabled ? "left-6" : "left-1"
				}`}
			/>
		</button>
	);
}

export default function PreferencesSettings() {
	const [theme, setTheme] = useState("system");
	const [language, setLanguage] = useState("english");
	const [dateFormat, setDateFormat] = useState("us");
	const [defaultAccount, setDefaultAccount] = useState("checking");
	const [showAccountNumbers, setShowAccountNumbers] = useState(false);
	const [reduceMotion, setReduceMotion] = useState(false);

	return (
		<div className="space-y-6">
			{/* Appearance */}
			<Card>
				<div className="border-b border-gray-100 px-5 py-5 sm:px-6">
					<div className="flex items-center gap-3">
						<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eef8f0] text-[#397747]">
							<Monitor size={20} weight="duotone" />
						</div>

						<div>
							<h2 className="text-lg font-800">Appearance</h2>

							<p className="mt-1 text-sm font-600 text-gray-400">
								Customize how your banking experience looks.
							</p>
						</div>
					</div>
				</div>

				<div className="p-5 sm:p-6">
					<p className="mb-3 text-xs font-800 text-gray-600">Theme</p>

					<div className="grid gap-3 sm:grid-cols-3">
						{[
							{
								value: "system",
								label: "System",
								icon: Monitor,
							},
							{
								value: "light",
								label: "Light",
								icon: Sun,
							},
							{
								value: "dark",
								label: "Dark",
								icon: Moon,
							},
						].map((option) => {
							const Icon = option.icon;
							const active = theme === option.value;

							return (
								<button
									key={option.value}
									type="button"
									onClick={() => setTheme(option.value)}
									className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition ${
										active
											? "border-[#9bcba5] bg-[#f3faf4] text-[#397747]"
											: "border-gray-200 text-gray-600 hover:bg-gray-50"
									}`}
								>
									<Icon size={19} weight="duotone" />

									<span className="text-sm font-800">{option.label}</span>
								</button>
							);
						})}
					</div>
				</div>
			</Card>

			{/* Language & region */}
			<Card>
				<div className="border-b border-gray-100 px-5 py-5 sm:px-6">
					<div className="flex items-center gap-3">
						<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eef8f0] text-[#397747]">
							<Globe size={20} weight="duotone" />
						</div>

						<div>
							<h2 className="text-lg font-800">Language & region</h2>

							<p className="mt-1 text-sm font-600 text-gray-400">
								Control regional formatting throughout your account.
							</p>
						</div>
					</div>
				</div>

				<div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
					<SelectField
						label="Language"
						value={language}
						onChange={(event) => setLanguage(event.target.value)}
					>
						<option value="english">English (US)</option>
					</SelectField>

					<SelectField
						label="Date format"
						value={dateFormat}
						onChange={(event) => setDateFormat(event.target.value)}
					>
						<option value="us">MM/DD/YYYY</option>
						<option value="international">DD/MM/YYYY</option>
					</SelectField>
				</div>
			</Card>

			{/* Account display */}
			<Card>
				<div className="border-b border-gray-100 px-5 py-5 sm:px-6">
					<div className="flex items-center gap-3">
						<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eef8f0] text-[#397747]">
							<Eye size={20} weight="duotone" />
						</div>

						<div>
							<h2 className="text-lg font-800">Account display</h2>

							<p className="mt-1 text-sm font-600 text-gray-400">
								Choose how account information appears to you.
							</p>
						</div>
					</div>
				</div>

				<div className="space-y-5 p-5 sm:p-6">
					<SelectField
						label="Default account"
						value={defaultAccount}
						onChange={(event) => setDefaultAccount(event.target.value)}
					>
						<option value="checking">Everyday Checking</option>
						<option value="savings">Savings</option>
						<option value="credit">Platinum Credit Card</option>
					</SelectField>

					<div className="flex items-center justify-between gap-5">
						<div>
							<h3 className="text-sm font-800 text-gray-800">
								Show full account numbers
							</h3>

							<p className="mt-1 text-sm font-600 text-gray-400">
								Display complete account numbers instead of masking them.
							</p>
						</div>

						<Toggle
							enabled={showAccountNumbers}
							onChange={() => setShowAccountNumbers((current) => !current)}
						/>
					</div>
				</div>
			</Card>

			{/* Accessibility */}
			<Card>
				<div className="border-b border-gray-100 px-5 py-5 sm:px-6">
					<div className="flex items-center gap-3">
						<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eef8f0] text-[#397747]">
							<Person size={20} weight="duotone" />
						</div>

						<div>
							<h2 className="text-lg font-800">Accessibility</h2>

							<p className="mt-1 text-sm font-600 text-gray-400">
								Adjust the interface for a more comfortable experience.
							</p>
						</div>
					</div>
				</div>

				<div className="flex items-center justify-between gap-5 p-5 sm:p-6">
					<div>
						<h3 className="text-sm font-800 text-gray-800">Reduce motion</h3>

						<p className="mt-1 text-sm font-600 text-gray-400">
							Minimize animations and transitions throughout the application.
						</p>
					</div>

					<Toggle
						enabled={reduceMotion}
						onChange={() => setReduceMotion((current) => !current)}
					/>
				</div>
			</Card>
		</div>
	);
}
