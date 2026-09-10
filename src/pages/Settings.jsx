import { useState } from "react";
import {
	UserCircle,
	ShieldCheck,
	Bell,
	LockKey,
	CaretRight,
	CheckCircle,
} from "@phosphor-icons/react";
import Card from "../components/ui/Card";

function Toggle({ checked, onChange }) {
	return (
		<button
			type="button"
			onClick={() => onChange(!checked)}
			aria-pressed={checked}
			className={`relative h-6 w-11 rounded-full transition ${checked ? "bg-[#397747]" : "bg-gray-200"}`}
		>
			<span
				className={`absolute top-1 size-4 rounded-full bg-white transition ${checked ? "left-6" : "left-1"}`}
			/>
		</button>
	);
}

export default function Settings() {
	const [alerts, setAlerts] = useState(true);
	const [paperless, setPaperless] = useState(true);
	const [saved, setSaved] = useState(false);

	const save = () => {
		setSaved(true);
		window.setTimeout(() => setSaved(false), 2500);
	};

	return (
		<div className="space-y-8">
			<div>
				<p className="text-sm font-700 text-gray-400">Your preferences</p>
				<h1 className="mt-1 text-2xl font-800 tracking-tight sm:text-3xl">
					Settings
				</h1>
			</div>

			<div className="grid gap-5 lg:grid-cols-[300px_minmax(0,1fr)]">
				<Card className="h-fit p-5">
					<div className="flex items-center gap-3">
						<UserCircle size={48} weight="duotone" className="text-gray-500" />
						<div>
							<p className="font-800">Frank Welch</p>
							<p className="text-xs font-600 text-gray-400">
								Member since 2021
							</p>
						</div>
					</div>
					<div className="mt-5 space-y-1">
						{["Profile", "Security", "Notifications", "Preferences"].map(
							(item, index) => (
								<button
									key={item}
									className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-800 ${index === 0 ? "bg-[#edf7ef] text-[#2c6a3a]" : "text-gray-500 hover:bg-gray-50"}`}
								>
									{item}
									<CaretRight size={16} />
								</button>
							),
						)}
					</div>
				</Card>

				<div className="space-y-5">
					<Card className="p-6">
						<div className="flex items-center gap-3">
							<UserCircle
								size={22}
								weight="duotone"
								className="text-[#397747]"
							/>
							<div>
								<h2 className="font-800">Profile information</h2>
								<p className="text-xs text-gray-400">
									Keep your personal information up to date.
								</p>
							</div>
						</div>
						<div className="mt-6 grid gap-4 sm:grid-cols-2">
							<label>
								<span className="mb-2 block text-xs font-800 text-gray-700">
									First name
								</span>
								<input
									defaultValue="Charles"
									className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-sm outline-none focus:border-[#8fc29a]"
								/>
							</label>
							<label>
								<span className="mb-2 block text-xs font-800 text-gray-700">
									Last name
								</span>
								<input
									defaultValue="Mountbatten"
									className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-sm outline-none focus:border-[#8fc29a]"
								/>
							</label>
							<label className="sm:col-span-2">
								<span className="mb-2 block text-xs font-800 text-gray-700">
									Email address
								</span>
								<input
									defaultValue="charles.mountbatten@mail.com"
									type="email"
									className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-sm outline-none focus:border-[#8fc29a]"
								/>
							</label>
						</div>
						<button
							onClick={save}
							className="mt-5 rounded-xl bg-[#b9dfc2] px-4 py-2.5 text-sm font-800 text-[#17351f]"
						>
							Save changes
						</button>
					</Card>

					<Card className="divide-y divide-gray-100">
						<div className="flex items-center gap-3 p-5">
							<ShieldCheck
								size={22}
								weight="duotone"
								className="text-[#397747]"
							/>
							<div>
								<h2 className="font-800">Security</h2>
								<p className="text-xs text-gray-400">
									Manage how your account is protected.
								</p>
							</div>
						</div>
						<button className="flex w-full items-center justify-between p-5 text-left hover:bg-gray-50">
							<span>
								<span className="block text-sm font-800">Change password</span>
								<span className="mt-1 block text-xs text-gray-400">
									Update your sign-in password
								</span>
							</span>
							<CaretRight size={18} className="text-gray-300" />
						</button>
						<button className="flex w-full items-center justify-between p-5 text-left hover:bg-gray-50">
							<span className="flex items-center gap-3">
								<LockKey size={20} />
								<span>
									<span className="block text-sm font-800">
										Two-step verification
									</span>
									<span className="mt-1 block text-xs text-gray-400">
										Add another layer of protection
									</span>
								</span>
							</span>
							<span className="rounded-full bg-[#edf7ef] px-2.5 py-1 text-[10px] font-800 text-[#397747]">
								Enabled
							</span>
						</button>
					</Card>

					<Card className="divide-y divide-gray-100">
						<div className="flex items-center gap-3 p-5">
							<Bell size={22} weight="duotone" className="text-[#397747]" />
							<div>
								<h2 className="font-800">Notifications</h2>
								<p className="text-xs text-gray-400">
									Choose how we keep you informed.
								</p>
							</div>
						</div>
						<div className="flex items-center justify-between gap-4 p-5">
							<div>
								<p className="text-sm font-800">Transaction alerts</p>
								<p className="mt-1 text-xs text-gray-400">
									Get notified about account activity.
								</p>
							</div>
							<Toggle checked={alerts} onChange={setAlerts} />
						</div>
						<div className="flex items-center justify-between gap-4 p-5">
							<div>
								<p className="text-sm font-800">Paperless statements</p>
								<p className="mt-1 text-xs text-gray-400">
									Receive statements electronically.
								</p>
							</div>
							<Toggle checked={paperless} onChange={setPaperless} />
						</div>
					</Card>
				</div>
			</div>

			{saved && (
				<div className="fixed bottom-24 right-4 z-50 flex items-center gap-2 rounded-xl bg-[#17351f] px-4 py-3 text-sm font-800 text-white shadow-lg lg:bottom-6 lg:right-6">
					<CheckCircle size={18} weight="fill" className="text-[#b9dfc2]" />{" "}
					Changes saved
				</div>
			)}
		</div>
	);
}
