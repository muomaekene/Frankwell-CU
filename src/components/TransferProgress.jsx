import { Bank, ArrowRight, Wallet } from "@phosphor-icons/react";
import { formatMoney } from "../data/accounts";
import { day } from "../bank";
export default function TransferProgress({ plan }) {
	return (
		<div role="status" className="panel text-center py-12">
			<div
				aria-hidden="true"
				className="flex justify-center items-center gap-5 mb-6 text-[#397747]"
			>
				<Wallet size={36} weight="duotone" />
				<ArrowRight size={28} className="transfer-arrow" />
				<Bank size={36} weight="duotone" />
			</div>
			<h2>{plan.date > day() ? "Scheduling payment" : "Processing payment"}</h2>
			<p className="mt-2 muted">
				{formatMoney(plan.amount / 100)} · Local record only
			</p>
			<div className="mx-auto mt-6 h-1.5 w-44 rounded-full bg-gray-100 overflow-hidden">
				<div className="transfer-bar h-full rounded-full bg-[#64ad75]" />
			</div>
			<p className="mt-4 muted">
				Stay on this page until the payment details appear.
			</p>
		</div>
	);
}
