import {
	CreditCard,
	PiggyBank,
	Wallet,
	ArrowRight,
} from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { formatMoney } from "../../data/accounts";

const icons = { Checking: Wallet, Savings: PiggyBank, Credit: CreditCard };

export default function AccountCard({ account }) {
	const Icon = icons[account.type];

	return (
		<Link
			to={`/accounts/${account.id}`}
			className="group min-w-0 flex-1 rounded-2xl border border-gray-200/80 bg-white p-5 transition hover:-translate-y-0.5 hover:border-gray-300"
		>
			<div className="flex items-start justify-between">
				<div className="flex size-10 items-center justify-center rounded-xl bg-[#eff7f0] text-[#397747]">
					<Icon size={21} weight="duotone" />
				</div>
				<ArrowRight
					size={18}
					className="text-gray-300 transition group-hover:translate-x-0.5 group-hover:text-[#397747]"
				/>
			</div>
			<div className="mt-5">
				<p className="text-sm font-700 text-gray-500">{account.name}</p>
				<p className="mt-1 text-xs font-600 text-gray-400">{account.number}</p>
				<p className="mt-4 text-2xl font-800 tracking-tight">
					{account.balance < 0 ? "-" : ""}
					{formatMoney(account.balance)}
				</p>
			</div>
			<div className="mt-4 flex justify-between border-t border-gray-100 pt-3 text-xs">
				<span className="text-gray-400">
					{account.type === "Credit" ? "Available credit" : "Available balance"}
				</span>
				<span className="font-800 text-gray-700">
					{formatMoney(account.available)}
				</span>
			</div>
		</Link>
	);
}
