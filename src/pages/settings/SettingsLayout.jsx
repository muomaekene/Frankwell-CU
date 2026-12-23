import { Suspense } from "react";
import { NavLink, Outlet } from "react-router-dom";

const settingsNav = [
	{ label: "Profile", to: "/settings/profile" },
	{ label: "Security", to: "/settings/security" },
	{ label: "Notifications", to: "/settings/notifications" },
	{ label: "Preferences", to: "/settings/preferences" },
];

export default function SettingsLayout() {
	return (
		<div>
			<div className="mb-6">
				<h1 className="text-2xl font-800 tracking-tight">Settings</h1>
				<p className="mt-1 text-sm font-600 text-gray-400">
					Manage your account and preferences.
				</p>
			</div>

			<div className="grid gap-6 grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)]">
				{/* Settings navigation */}
				<aside>
					<nav className="rounded-2xl border border-gray-100 bg-white p-2">
						{settingsNav.map((item) => (
							<NavLink
								key={item.to}
								to={item.to}
								className={({ isActive }) =>
									`block rounded-xl px-3 py-2.5 text-sm font-700 transition ${
										isActive
											? "bg-[#eaf6ed] text-[#397747]"
											: "text-gray-600 hover:bg-gray-50"
									}`
								}
							>
								{item.label}
							</NavLink>
						))}
					</nav>
				</aside>

				{/* Selected settings section */}
				<div>
					<Suspense
						fallback={
							<p role="status" className="muted">
								Loading settings…
							</p>
						}
					>
						<Outlet />
					</Suspense>
				</div>
			</div>
		</div>
	);
}
