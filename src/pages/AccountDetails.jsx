import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CreditCard, PiggyBank, Wallet, ArrowUpRight, ArrowDownLeft, Swap, Bank, ShoppingCart } from "@phosphor-icons/react";
import { accounts, formatMoney } from "../data/accounts";
import { transactions } from "../data/transactions";
import Card from "../components/ui/Card";

const icons = { briefcase: Bank, coffee: ShoppingCart, basket: ShoppingCart, play: ShoppingCart, car: ShoppingCart, swap: Swap, bank: Bank, shopping: ShoppingCart };

export default function AccountDetails() {
  const { accountId } = useParams();
  const account = accounts.find((item) => item.id === accountId) || accounts[0];
  const accountTransactions = transactions.filter((tx) => tx.accountId === account.id);
  const Icon = account.type === "Checking" ? Wallet : account.type === "Savings" ? PiggyBank : CreditCard;

  return (
    <div className="space-y-7">
      <Link to="/accounts" className="inline-flex items-center gap-2 text-xs font-800 text-gray-500 hover:text-gray-900"><ArrowLeft size={16} /> Back to accounts</Link>

      <div className="grid gap-5 lg:grid-cols-[340px_minmax(0,1fr)]">
        <Card className="h-fit overflow-hidden">
          <div className="bg-[#17351f] p-6 text-white">
            <div className="flex size-11 items-center justify-center rounded-xl bg-white/10 text-[#b9dfc2]"><Icon size={24} weight="duotone" /></div>
            <p className="mt-6 text-sm font-700 text-white/60">{account.name}</p>
            <p className="mt-1 text-xs font-600 text-white/40">{account.number}</p>
            <p className="mt-5 text-3xl font-800 tracking-tight">{account.balance < 0 ? "-" : ""}{formatMoney(account.balance)}</p>
          </div>
          <div className="space-y-4 p-5 text-sm">
            <div className="flex justify-between"><span className="text-gray-400">Available</span><span className="font-800">{formatMoney(account.available)}</span></div>
            {account.limit && <div className="flex justify-between"><span className="text-gray-400">Credit limit</span><span className="font-800">{formatMoney(account.limit)}</span></div>}
            <div className="flex justify-between"><span className="text-gray-400">Account type</span><span className="font-800">{account.type}</span></div>
          </div>
        </Card>

        <section>
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h1 className="text-xl font-800 tracking-tight">Transactions</h1>
              <p className="mt-1 text-xs font-600 text-gray-400">Activity for {account.name}</p>
            </div>
            <button className="text-xs font-800 text-[#397747]">Filter</button>
          </div>
          <Card className="overflow-hidden">
            {accountTransactions.length ? accountTransactions.map((tx, index) => {
              const TxIcon = icons[tx.icon] || ShoppingCart;
              return (
                <div key={tx.id} className={`flex items-center gap-3 px-4 py-4 sm:px-5 ${index ? "border-t border-gray-100" : ""}`}>
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-500"><TxIcon size={19} weight="duotone" /></div>
                  <div className="min-w-0 flex-1"><p className="truncate text-sm font-800">{tx.merchant}</p><p className="truncate text-xs font-600 text-gray-400">{tx.category}</p></div>
                  <div className="shrink-0 text-right"><p className={`text-sm font-800 ${tx.type === "credit" ? "text-[#397747]" : "text-gray-800"}`}>{tx.type === "credit" ? "+" : "-"}{formatMoney(tx.amount)}</p><p className="text-xs font-600 text-gray-400">{tx.date}</p></div>
                </div>
              );
            }) : <div className="p-8 text-center text-sm text-gray-400">No transactions for this account yet.</div>}
          </Card>
        </section>
      </div>
    </div>
  );
}
