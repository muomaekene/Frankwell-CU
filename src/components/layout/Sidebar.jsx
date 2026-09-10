import { NavLink } from "react-router-dom";
import {
  House,
  Wallet,
  ArrowsLeftRight,
  Files,
  Lifebuoy,
  Gear,
  SignOut,
  ShieldCheck,
} from "@phosphor-icons/react";

const links = [
  { to: "/", label: "Overview", icon: House, end: true },
  { to: "/accounts", label: "Accounts", icon: Wallet },
  { to: "/pay-transfer", label: "Pay & Transfer", icon: ArrowsLeftRight },
  { to: "/statements", label: "Statements & Documents", icon: Files },
  { to: "/help", label: "Help & Support", icon: Lifebuoy },
];

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex fixed inset-y-0 left-0 z-30 w-64 flex-col border-r border-gray-200/80 bg-white px-5 py-6">
      <div className="flex items-center gap-3 px-2">
        <div className="flex size-9 items-center justify-center rounded-xl bg-[#cce9d3]">
          <ShieldCheck size={21} weight="duotone" className="text-[#285d36]" />
        </div>
        <div>
          <div className="text-[15px] font-800 tracking-tight">Frankwell</div>
          <div className="text-[11px] font-600 text-gray-400">Credit Union</div>
        </div>
      </div>

      <nav className="mt-10 space-y-1">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-700 transition ${
                isActive
                  ? "bg-[#edf7ef] text-[#245d32]"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            <Icon size={19} weight="duotone" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto space-y-1 border-t border-gray-100 pt-5">
        <NavLink to="/settings" className={({ isActive }) => `flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-700 ${isActive ? "bg-[#edf7ef] text-[#245d32]" : "text-gray-500 hover:bg-gray-50"}`}>
          <Gear size={19} weight="duotone" /> Settings
        </NavLink>
        <NavLink to="/sign-in" className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-700 text-gray-500 hover:bg-gray-50">
          <SignOut size={19} weight="duotone" /> Sign out
        </NavLink>
      </div>
    </aside>
  );
}