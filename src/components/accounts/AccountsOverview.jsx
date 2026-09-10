import AccountCard from "./AccountCard";

export default function AccountsOverview({ accounts }) {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-800 tracking-tight">Your accounts</h2>
          <p className="mt-0.5 text-xs font-600 text-gray-400">Balances across your Frankwell accounts</p>
        </div>
        <a href="/accounts" className="text-xs font-800 text-[#397747] hover:underline">View all</a>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-1 scrollbar-none">
        {accounts.slice(0, 2).map((account) => <AccountCard key={account.id} account={account} />)}
      </div>
    </section>
  );
}