import { useState } from "react";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

export default function ProfileSettings() {
	const [saved, setSaved] = useState(false);

	function handleSubmit(event) {
		event.preventDefault();

		setSaved(true);

		setTimeout(() => {
			setSaved(false);
		}, 2500);
	}

	return (
		<Card>
			<div className="border-b border-gray-100 px-5 py-5 sm:px-6">
				<h2 className="text-lg font-800">Profile</h2>
				<p className="mt-1 text-sm font-600 text-gray-400">
					Update your personal information.
				</p>
			</div>

			<form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-6">
				<div className="grid gap-5 sm:grid-cols-2">
					<div>
						<label className="mb-2 block text-xs font-800 text-gray-600">
							First name
						</label>

						<input
							defaultValue="Frank"
							className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#8fc79b]"
						/>
					</div>

					<div>
						<label className="mb-2 block text-xs font-800 text-gray-600">
							Last name
						</label>

						<input
							defaultValue="Welch"
							className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#8fc79b]"
						/>
					</div>
				</div>

				<div>
					<label className="mb-2 block text-xs font-800 text-gray-600">
						Email address
					</label>

					<input
						type="email"
						defaultValue="frank.welch@example.com"
						className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#8fc79b]"
					/>
				</div>

				<div className="flex items-center justify-between gap-4 pt-2">
					{saved ? (
						<p className="text-sm font-700 text-[#397747]">Changes saved</p>
					) : (
						<span />
					)}

					<Button type="submit">Save changes</Button>
				</div>
			</form>
		</Card>
	);
}
