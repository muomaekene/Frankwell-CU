import { ArrowsLeftRight, Receipt, UserCirclePlus } from "@phosphor-icons/react";
import Card from "../components/ui/Card";
import { Link } from "react-router-dom";

const actions = [
  ["Transfer between accounts", "Move money between your Frankwell accounts.", ArrowsLeftRight],
  ["Pay a bill", "Schedule or make a payment to a biller.", Receipt],
  ["Send money", "Send money to a saved recipient.", UserCirclePlus],
];

export default function PayTransfer() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-700 text-gray-400">Move money securely</p>
        <h1 className="mt-1 text-2xl font-800 tracking-tight sm:text-3xl">Pay & Transfer</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {actions.map(([title, description, Icon]) => (
          <Card key={title} className="p-6 transition hover:-translate-y-0.5 hover:border-gray-300">
            <div className="flex size-11 items-center justify-center rounded-xl bg-[#edf7ef] text-[#397747]">
              <Icon size={23} weight="duotone" />
            </div>
            <h2 className="mt-5 text-base font-800">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">{description}</p>
            <Link to="/pay-transfer" className="mt-6 inline-flex rounded-xl bg-[#b9dfc2] px-4 py-2.5 text-sm font-800 text-[#17351f]">Get started</Link>
          </Card>
        ))}
      </div>
    </div>
  );
}