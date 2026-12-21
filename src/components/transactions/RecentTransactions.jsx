import { useBank } from "../../BankContext";
import {
	Briefcase,
	Coffee,
	Basket,
	PlayCircle,
	Car,
	ArrowsLeftRight,
	Bank,
	ShoppingCart,
	Receipt,
} from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import Card from "../ui/Card";
import { formatMoney } from "../../data/accounts";

const icons = {
	briefcase: Briefcase,
	coffee: Coffee,
	basket: Basket,
	play: PlayCircle,
	car: Car,
	swap: ArrowsLeftRight,
	bank: Bank,
	shopping: ShoppingCart,
};

export default function RecentTransactions({ transactions, full = false }) {
	const { formatDate } = useBank();
	return (
		<section>
			{!full && (
				<div className="mb-4 flex items-center justify-between">
					<div>
						<h2 className="text-lg font-800 tracking-tight">
							Recent transactions
						</h2>
						<p className="mt-0.5 text-xs font-600 text-gray-400">
							Your latest account activity
						</p>
					</div>
					<Link
						to="/activity"
						className="text-xs font-800 text-[#397747] hover:underline"
					>
						View all
					</Link>
				</div>
			)}
			<Card className="overflow-hidden">
				{transactions.map((tx, index) => {
					const Icon = icons[tx.icon] || Receipt;
					return (
						<Link
							to={`/activity/${tx.id}`}
							key={tx.id}
							className={`flex items-center gap-2 px-3 py-4 sm:px-5 transition hover:bg-gray-50 ${index ? "border-t border-gray-100" : ""}`}
						>
							<div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-500">
								<Icon size={19} weight="duotone" />
							</div>
							<div className="min-w-0 flex-1">
								<p className="truncate text-sm font-800">{tx.merchant}</p>
								<p className="truncate text-xs font-600 text-gray-400">
									{tx.category} · {tx.status}
								</p>
							</div>
							<div className="shrink-0 text-right">
								<p
									className={`text-sm font-800 ${tx.type === "credit" ? "text-[#397747]" : "text-gray-800"}`}
								>
									{tx.type === "credit" ? "+" : "-"}
									{formatMoney(Math.abs(tx.amount))}
								</p>
								<p className="text-xs font-600 text-gray-400">
									{formatDate(tx.date)}
								</p>
							</div>
						</Link>
					);
				})}
			</Card>
		</section>
	);
}
