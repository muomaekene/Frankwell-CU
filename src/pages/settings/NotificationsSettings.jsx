import { useState } from "react";
import { Bell, ShieldCheck, FileText, Check } from "@phosphor-icons/react";
import Card from "../../components/ui/Card";

function Toggle({ enabled, onChange, disabled = false }) {
	return (
		<button
			type="button"
			onClick={onChange}
			disabled={disabled}
			aria-pressed={enabled}
			className={`relative inline-flex h-6 w-11 flex-none items-center rounded-full transition-colors ${
				enabled ? "bg-[#79b887]" : "bg-gray-200"
			} ${disabled ? "cursor-not-allowed opacity-70" : "cursor-pointer"}`}
		>
			<span
				className={`absolute h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${
					enabled ? "translate-x-6" : "translate-x-1"
				}`}
			/>
		</button>
	);
}

function SettingRow({
	icon: Icon,
	title,
	description,
	enabled,
	onChange,
	disabled = false,
}) {
	return (
		<div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5 sm:gap-6">
			<div className="flex min-w-0 items-start gap-4">
				<div className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-[#eef8f0] text-[#397747]">
					<Icon size={20} weight="duotone" />
				</div>

				<div className="min-w-0">
					<h3 className="text-sm font-800 text-gray-800">{title}</h3>

					<p className="mt-1 text-sm font-600 leading-6 text-gray-400">
						{description}
					</p>
				</div>
			</div>

			<Toggle enabled={enabled} onChange={onChange} disabled={disabled} />
		</div>
	);
}

export default function NotificationsSettings() {
	const [settings, setSettings] = useState({
		transactions: true,
		statements: true,
		security: true,
	});

	function toggleSetting(name) {
		setSettings((current) => ({
			...current,
			[name]: !current[name],
		}));
	}

	return (
		<div className="space-y-6">
			<Card>
				<div className="border-b border-gray-100 px-5 py-5 sm:px-6">
					<h2 className="text-lg font-800">Notifications</h2>

					<p className="mt-1 text-sm font-600 text-gray-400">
						Choose which account activity you want to be notified about.
					</p>
				</div>

				<div className="divide-y divide-gray-100 px-5 sm:px-6">
					<SettingRow
						icon={Bell}
						title="Transaction alerts"
						description="Get notified when money moves in or out of your accounts."
						enabled={settings.transactions}
						onChange={() => toggleSetting("transactions")}
					/>

					<SettingRow
						icon={FileText}
						title="Statements & account activity"
						description="Receive notifications when new statements and important account documents are available."
						enabled={settings.statements}
						onChange={() => toggleSetting("statements")}
					/>

					<SettingRow
						icon={ShieldCheck}
						title="Security alerts"
						description="Receive alerts about new sign-ins, password changes, and other important security activity."
						enabled={settings.security}
						onChange={() => {}}
						disabled
					/>
				</div>
			</Card>

			<div className="flex items-start gap-3 rounded-2xl border border-[#dcefe0] bg-[#f5fbf6] p-4">
				<Check
					size={20}
					weight="bold"
					className="mt-0.5 flex-none text-[#397747]"
				/>

				<p className="text-xs font-600 leading-5 text-[#397747]">
					Security alerts cannot be disabled because they help protect your
					account.
				</p>
			</div>
		</div>
	);
}
