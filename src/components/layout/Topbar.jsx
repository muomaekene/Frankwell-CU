import { useBank } from "../../BankContext";
import { useState, useEffect } from "react";
import {
	Bell,
	MagnifyingGlass,
	UserCircle,
	CaretDown,
	Gear,
	SignOut,
} from "@phosphor-icons/react";
import { Link, NavLink, useLocation } from "react-router-dom";

export default function Topbar() {
	const [profileOpen, setProfileOpen] = useState(false);
	const [notificationsOpen, setNotificationsOpen] = useState(false);

	const { name, profile, logout, alerts, update } = useBank();
	const location = useLocation();
	const close = () => {
		setNotificationsOpen(false);
		setProfileOpen(false);
	};
	useEffect(close, [location]);
	useEffect(() => {
		const dismiss = (e) => {
			if (
				e.key === "Escape" ||
				(e.type === "pointerdown" && !e.target.closest("header"))
			)
				close();
		};
		document.addEventListener("pointerdown", dismiss);
		document.addEventListener("keydown", dismiss);
		return () => {
			document.removeEventListener("pointerdown", dismiss);
			document.removeEventListener("keydown", dismiss);
		};
	}, []);
	return (
		<header className="sticky top-0 z-30 border-b border-gray-200/70 bg-[#FAFBF9]/90 backdrop-blur-xl">
			<div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
				<div className="lg:hidden flex items-center gap-2">
					<div className="flex size-8 items-center justify-center rounded-lg bg-[#cce9d3]">
						<span className="text-sm font-800 text-[#285d36]">F</span>
					</div>
					<span className="text-sm font-800">Frankwell</span>
				</div>

				<div className="hidden lg:block">
					<form action="/activity" className="relative w-72">
						<MagnifyingGlass
							size={18}
							className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
						/>
						<input
							name="q"
							aria-label="Search transactions"
							placeholder="Search transactions"
							className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#a8d4b1]"
						/>
					</form>
				</div>

				<div className="flex items-center gap-1 sm:gap-2">
					<div className="relative">
						<button
							onClick={() => {
								setNotificationsOpen(!notificationsOpen);
								setProfileOpen(false);
							}}
							className="relative flex size-10 items-center justify-center rounded-xl text-gray-500 hover:bg-white"
							aria-label="Notifications"
						>
							<Bell size={21} weight="duotone" />
							{alerts.length > 0 && (
								<span className="absolute right-2 top-2 size-1.5 rounded-full bg-[#4d9960]" />
							)}
						</button>
						{notificationsOpen && (
							<div className="absolute -right-10 sm:right-0 top-12 w-72 max-h-[70vh] overflow-auto rounded-2xl border border-gray-200 bg-white p-4 shadow-xl">
								<div className="flex items-center justify-between">
									<p className="text-sm font-800">Notifications</p>
									<span className="rounded-full bg-[#edf7ef] px-2 py-1 text-[10px] font-800 text-[#397747]">
										{alerts.length} new
									</span>
								</div>
								{alerts.map((a) => (
									<Link
										className="block border-b border-gray-100 py-3 text-xs"
										key={a.id}
										to={a.link}
									>
										{a.message}
									</Link>
								))}
								{alerts.length > 0 && (
									<button
										className="action mt-3"
										onClick={() => update((m) => ({ ...m, alerts: [] }))}
									>
										Clear alerts
									</button>
								)}
							</div>
						)}
					</div>

					<div className="relative">
						<button
							onClick={() => {
								setNotificationsOpen(false);
								setProfileOpen(!profileOpen);
							}}
							className="flex size-10 items-center justify-center rounded-xl text-gray-600 hover:bg-white sm:h-auto sm:w-auto sm:gap-2 sm:px-2.5 sm:py-2"
							aria-label="Open profile menu"
						>
							<UserCircle
								size={29}
								weight="duotone"
								className="text-gray-500"
							/>
							<span className="hidden max-w-44 truncate text-sm font-700 sm:block">
								{profile?.preferredName || name}
							</span>
							<CaretDown size={14} className="hidden text-gray-400 sm:block" />
						</button>
						{profileOpen && (
							<div className="absolute right-0 top-12 w-52 rounded-2xl border border-gray-200 bg-white p-2 shadow-xl">
								<div className="border-b border-gray-100 px-3 py-2">
									<p className="text-sm font-800">{name}</p>
									<p className="text-[11px] text-gray-400">
										Credit union member
									</p>
								</div>
								<Link
									onClick={() => setProfileOpen(false)}
									to="/settings"
									className="mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-800 text-gray-600 hover:bg-gray-50"
								>
									<Gear size={18} weight="duotone" /> Settings
								</Link>
								<NavLink
									to="/sign-in"
									onClick={logout}
									className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-800 text-gray-600 hover:bg-gray-50"
								>
									<SignOut size={18} weight="duotone" /> Sign out
								</NavLink>
							</div>
						)}
					</div>
				</div>
			</div>
		</header>
	);
}
