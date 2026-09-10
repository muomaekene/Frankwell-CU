import { DownloadSimple, FileText, MagnifyingGlass } from "@phosphor-icons/react";
import Card from "../components/ui/Card";

const docs = [
  ["August 2026 statement", "Everyday Checking •••• 4821", "Aug 31, 2026"],
  ["August 2026 statement", "Primary Savings •••• 1094", "Aug 31, 2026"],
  ["July 2026 statement", "Everyday Checking •••• 4821", "Jul 31, 2026"],
  ["July 2026 statement", "Primary Savings •••• 1094", "Jul 31, 2026"],
];

export default function Statements() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-700 text-gray-400">Your records</p>
        <h1 className="mt-1 text-2xl font-800 tracking-tight sm:text-3xl">Statements & Documents</h1>
      </div>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-gray-100 p-5">
          <h2 className="font-800">Documents</h2>
          <button className="flex size-9 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-50"><MagnifyingGlass size={19} /></button>
        </div>
        {docs.map(([title, account, date], i) => (
          <div key={`${title}-${account}`} className={`flex items-center gap-4 p-5 ${i ? "border-t border-gray-100" : ""}`}>
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-500"><FileText size={20} weight="duotone" /></div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-800">{title}</p>
              <p className="truncate text-xs text-gray-400">{account} · {date}</p>
            </div>
            <button onClick={() => window.alert("Statement download would begin here in the production app.")} className="flex size-9 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-50" aria-label="Download statement"><DownloadSimple size={19} /></button>
          </div>
        ))}
      </Card>
    </div>
  );
}