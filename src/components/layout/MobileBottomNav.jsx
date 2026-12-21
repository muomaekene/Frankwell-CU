import { NavLink, useLocation, Link } from "react-router-dom";
import {
	House,
	Wallet,
	ArrowsLeftRight,
	DotsThree,
	Files,
	Lifebuoy,
	Gear,
} from "@phosphor-icons/react";
import { useState } from "react";

const items = [
	{ to: "/", label: "Home", icon: House, end: true },
	{ to: "/accounts", label: "Accounts", icon: Wallet },
	{ to: "/pay-transfer", label: "Pay", icon: ArrowsLeftRight },
];

const navClass = (active) =>
	`flex min-w-16 flex-col items-center justify-center gap-1 rounded-xl px-3 py-1.5 text-[11px] leading-4 font-800 ${active ? "text-[#2c6a3a]" : "text-gray-400"}`;

export default function MobileBottomNav() {
	const [open, setOpen] = useState(false);
	const location = useLocation();
	const moreActive = ["/statements", "/help", "/settings"].some((p) =>
		location.pathname.startsWith(p),
	);

	return (
		<>
			{open && (
				<div
					className="fixed inset-0 z-40 lg:hidden"
					onClick={() => setOpen(false)}
				>
					<div
						className="absolute bottom-20 right-3 w-60 rounded-2xl border border-gray-200 bg-white p-2 shadow-xl"
						onClick={(event) => event.stopPropagation()}
					>
						<Link
							onClick={() => setOpen(false)}
							to="/statements"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-800 text-gray-600 hover:bg-gray-50"
						>
							<Files size={19} weight="duotone" /> Statements & Documents
						</Link>
						<Link
							onClick={() => setOpen(false)}
							to="/help"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-800 text-gray-600 hover:bg-gray-50"
						>
							<Lifebuoy size={19} weight="duotone" /> Help & Support
						</Link>
						<Link
							onClick={() => setOpen(false)}
							to="/settings"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-800 text-gray-600 hover:bg-gray-50"
						>
							<Gear size={19} weight="duotone" /> Settings
						</Link>
					</div>
				</div>
			)}

			<nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200/80 bg-white/95 px-2 pb-[max(8px,env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl lg:hidden">
				<div className="mx-auto flex max-w-md items-center justify-around">
					{items.map(({ to, label, icon: Icon, end }) => (
						<NavLink
							key={to}
							to={to}
							end={end}
							className={({ isActive }) => navClass(isActive)}
						>
							<Icon size={22} weight="duotone" />
							<span>{label}</span>
						</NavLink>
					))}
					<button
						onClick={() => setOpen((value) => !value)}
						className={navClass(moreActive || open)}
					>
						<DotsThree size={22} weight="bold" />
						<span>More</span>
					</button>
				</div>
			</nav>
		</>
	);
}
