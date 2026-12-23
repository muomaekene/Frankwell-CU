import { useBank } from "../BankContext";
import {
	ArrowRight,
	Bank,
	Lifebuoy,
	ShieldCheck,
	Swap,
	Receipt,
	UserCirclePlus,
} from "@phosphor-icons/react";

import AccountsOverview from "../components/accounts/AccountsOverview";
import RecentTransactions from "../components/transactions/RecentTransactions";
import Card from "../components/ui/Card";
import { Link } from "react-router-dom";

const shortcuts = [
	{ label: "Transfer money", icon: Swap, to: "/pay-transfer" },
	{ label: "Pay a bill", icon: Receipt, to: "/pay-transfer/bill" },
	{
		label: "Add recipient",
		icon: UserCirclePlus,
		to: "/pay-transfer/recipients",
	},
];

export default function Overview() {
	const { accounts, transactions, name, profile, settings } = useBank();
	return (
		<div className="space-y-8">
			<div>
				<p className="text-sm font-700 text-gray-400">Welcome back</p>
				<h1 className="mt-1 text-2xl font-800 tracking-tight sm:text-3xl">
					{profile?.preferredName || name}
				</h1>
			</div>

			<AccountsOverview
				accounts={[...accounts].sort(
					(a, b) =>
						Number(b.id === settings.defaultAccount) -
						Number(a.id === settings.defaultAccount),
				)}
			/>

			<div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_340px]">
				<RecentTransactions transactions={transactions.slice(0, 6)} />

				<section>
					<div className="mb-4">
						<h2 className="text-lg font-800 tracking-tight">Quick actions</h2>
						<p className="mt-0.5 text-xs font-600 text-gray-400">
							Common things you may want to do
						</p>
					</div>
					<div className="space-y-2">
						{shortcuts.map(({ label, icon: Icon, to }) => (
							<Link
								key={label}
								to={to}
								className="flex items-center gap-3 rounded-2xl border border-gray-200/80 bg-white p-4 transition hover:-translate-y-0.5 hover:border-gray-300"
							>
								<span className="flex size-10 items-center justify-center rounded-xl bg-[#edf7ef] text-[#397747]">
									<Icon size={20} weight="duotone" />
								</span>
								<span className="flex-1 text-sm font-800">{label}</span>
								<ArrowRight size={18} className="text-gray-300" />
							</Link>
						))}
					</div>
				</section>
			</div>

			<div className="grid gap-4 md:grid-cols-2">
				<Card className="overflow-hidden">
					<div className="bg-[#eaf5ec] p-6">
						<Bank size={27} weight="duotone" className="text-[#397747]" />
						<h3 className="mt-5 text-lg font-800">Banking made easier</h3>
						<p className="mt-1 max-w-md text-sm leading-6 text-gray-600">
							Keep your everyday banking close at hand with simple, secure tools
							designed around you.
						</p>
						<Link
							to="/accounts"
							className="mt-5 inline-flex items-center gap-2 text-sm font-800 text-[#2e6b3b]"
						>
							Explore accounts <ArrowRight size={17} />
						</Link>
					</div>
				</Card>

				<Card className="p-6">
					<div className="flex size-10 items-center justify-center rounded-xl bg-gray-50 text-gray-600">
						<Lifebuoy size={21} weight="duotone" />
					</div>
					<h3 className="mt-5 text-lg font-800">Need a hand?</h3>
					<p className="mt-1 text-sm leading-6 text-gray-500">
						Find answers about payments, cards, account access and statements.
					</p>
					<Link
						to="/help"
						className="mt-5 inline-flex items-center gap-2 text-sm font-800 text-[#397747]"
					>
						Visit Help & Support <ArrowRight size={17} />
					</Link>
				</Card>
			</div>

			<div className="flex items-center gap-2 text-xs font-700 text-gray-400">
				<ShieldCheck size={16} weight="duotone" />
				For your privacy, sign out when you finish banking.
			</div>
		</div>
	);
}
