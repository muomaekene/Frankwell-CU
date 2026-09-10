import { useState } from "react";
import {
	Key,
	ShieldCheck,
	Laptop,
	DeviceMobile,
	CheckCircle,
	Trash,
} from "@phosphor-icons/react";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

export default function SecuritySettings() {
	const [twoStep, setTwoStep] = useState(true);
	const [devices, setDevices] = useState([
		{
			id: 1,
			name: "Chrome on Windows",
			location: "Current device",
			lastActive: "Active now",
			icon: Laptop,
		},
		{
			id: 2,
			name: "iPhone",
			location: "New York, NY",
			lastActive: "Active Aug 28",
			icon: DeviceMobile,
		},
	]);

	function removeDevice(id) {
		setDevices((current) => current.filter((device) => device.id !== id));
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

							<p className="mt-1 text-sm font-600 text-gray-400">
								Your password was last changed 3 months ago.
							</p>
						</div>

						<Button variant="secondary">Change password</Button>
					</div>
				</div>
			</Card>

			{/* Two-step verification */}
			<Card>
				<div className="border-b border-gray-100 px-5 py-5 sm:px-6">
					<h2 className="text-lg font-800">Two-step verification</h2>

					<p className="mt-1 text-sm font-600 text-gray-400">
						Add an extra layer of security when signing in.
					</p>
				</div>

				<div className="flex items-start justify-between gap-5 p-5 sm:p-6">
					<div className="flex gap-4">
						<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef8f0] text-[#397747]">
							<ShieldCheck size={20} weight="duotone" />
						</div>

						<div>
							<h3 className="text-sm font-800 text-gray-800">
								Two-step verification
							</h3>

							<p className="mt-1 text-sm font-600 leading-6 text-gray-400">
								We'll ask for an additional verification code when signing in
								from an unfamiliar device.
							</p>

							{twoStep && (
								<div className="mt-3 flex items-center gap-1.5 text-xs font-800 text-[#397747]">
									<CheckCircle size={15} weight="fill" />
									Enabled
								</div>
							)}
						</div>
					</div>

					<button
						type="button"
						onClick={() => setTwoStep((current) => !current)}
						className="shrink-0 text-xs font-800 text-[#397747] hover:underline"
					>
						{twoStep ? "Manage" : "Enable"}
					</button>
				</div>
			</Card>

			{/* Trusted devices */}
			<Card>
				<div className="border-b border-gray-100 px-5 py-5 sm:px-6">
					<h2 className="text-lg font-800">Trusted devices</h2>

					<p className="mt-1 text-sm font-600 text-gray-400">
						Review devices that have recently accessed your account.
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
										{device.location} · {device.lastActive}
									</p>
								</div>

								{device.location !== "Current device" && (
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
