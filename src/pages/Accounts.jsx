import { useBank } from "../BankContext";
import { Link } from "react-router-dom";
import { ArrowRight, Bell } from "@phosphor-icons/react";

import AccountCard from "../components/accounts/AccountCard";
import RecentTransactions from "../components/transactions/RecentTransactions";
import Card from "../components/ui/Card";

export default function Accounts() {
	const { accounts, transactions, settings } = useBank();
	return (
		<div className="space-y-8">
			<div>
				<p className="text-sm font-700 text-gray-400">Money at a glance</p>
				<h1 className="mt-1 text-2xl font-800 tracking-tight sm:text-3xl">
					Accounts
				</h1>
			</div>

			<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
				{accounts.map((account) => (
					<AccountCard key={account.id} account={account} />
				))}
			</div>

			<RecentTransactions transactions={transactions.slice(0, 6)} />

			<Card className="p-6">
				<h2 className="text-lg font-800">Account services</h2>
				<p className="mt-1 text-sm text-gray-500">
					Manage account details, statements, and preferences from one place.
				</p>
				<div className="mt-6 grid gap-3 sm:grid-cols-3">
					<Link
						to={"/accounts/" + settings.defaultAccount}
						className="flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3 text-left text-sm font-800 hover:bg-gray-50"
					>
						Account details <ArrowRight size={17} />
					</Link>
					<Link
						to="/statements"
						className="flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3 text-left text-sm font-800 hover:bg-gray-50"
					>
						Statements <ArrowRight size={17} />
					</Link>
					<Link
						to="/settings/notifications"
						className="flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3 text-left text-sm font-800 hover:bg-gray-50"
					>
						<span className="flex items-center gap-2">
							<Bell size={17} /> Manage alerts
						</span>
						<ArrowRight size={17} />
					</Link>
				</div>
			</Card>
		</div>
	);
}
