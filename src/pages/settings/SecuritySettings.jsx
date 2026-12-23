import { useBank } from "../../BankContext";

import { useState } from "react";
import { Key, Laptop, DeviceMobile, Trash } from "@phosphor-icons/react";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

export default function SecuritySettings() {
	const { settings, configure, changePassword } = useBank();
	const [message, setMessage] = useState("");
	const devices = [
		{
			id: 1,
			name: "This browser",
			location: "Current device",
			current: true,
			lastActive: "Active now",
			icon: Laptop,
		},
		...(settings.device
			? [
					{
						id: 2,
						name: "iPhone 15",
						location: "New York, NY",
						lastActive: "Last active Aug 28",
						icon: DeviceMobile,
					},
				]
			: []),
	];
	function removeDevice() {
		configure({ device: false });
	}
	async function change(e) {
		e.preventDefault();
		const form = e.currentTarget;
		const data = new FormData(form);
		try {
			await changePassword(data.get("current"), data.get("next"));
			form.reset();
			setMessage("Password updated");
		} catch (error) {
			setMessage(error.message);
		}
	}
	return (
		<div className="space-y-6">
			{/* Password */}
			<Card>
				<div className="flex items-start gap-4 p-5 sm:p-6">
					<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef8f0] text-[#397747]">
						<Key size={20} weight="duotone" />
					</div>

					<div className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
						<div>
							<h2 className="text-sm font-800 text-gray-800">Password</h2>
							<form className="stack mt-4" onSubmit={change}>
								<label>
									Current password
									<input
										name="current"
										required
										type="password"
										autoComplete="off"
									/>
								</label>
								<label>
									New password (10 characters minimum)
									<input
										name="next"
										required
										type="password"
										minLength={10}
										maxLength={128}
										autoComplete="off"
									/>
								</label>
								<Button>Change password</Button>
								<p role="status">{message}</p>
							</form>
						</div>
					</div>
				</div>
			</Card>

			{/* Trusted devices */}
			<Card>
				<div className="border-b border-gray-100 px-5 py-5 sm:px-6">
					<h2 className="text-lg font-800">Trusted devices</h2>

					<p className="mt-1 text-sm font-600 text-gray-400">
						Review the devices associated with your account.
					</p>
				</div>

				<div className="divide-y divide-gray-100">
					{devices.map((device) => {
						const Icon = device.icon;

						return (
							<div
								key={device.id}
								className="flex items-center gap-4 px-5 py-5 sm:px-6"
							>
								<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-500">
									<Icon size={20} weight="duotone" />
								</div>

								<div className="min-w-0 flex-1">
									<h3 className="text-sm font-800 text-gray-800">
										{device.name}
									</h3>

									<p className="mt-1 text-xs font-600 text-gray-400">
										{device.location} ·{" "}
										{device.current ? (
											<span className="device-active inline-flex items-center gap-2 font-800">
												<span className="device-light" aria-hidden="true" />
												{device.lastActive}
											</span>
										) : (
											device.lastActive
										)}
									</p>
								</div>

								{!device.current && (
									<button
										type="button"
										onClick={() => removeDevice(device.id)}
										className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
										aria-label={`Remove ${device.name}`}
									>
										<Trash size={18} />
									</button>
								)}
							</div>
						);
					})}
				</div>
			</Card>
		</div>
	);
}
