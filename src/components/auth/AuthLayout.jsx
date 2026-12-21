import { ShieldCheck, LockKey, ArrowRight } from "@phosphor-icons/react";
import { Link } from "react-router-dom";

export default function AuthLayout({ children, title, eyebrow, description }) {
	const isSignUp = title === "Create your account";
	return (
		<div className="min-h-screen bg-[#f5f7f5] lg:grid lg:grid-cols-[minmax(0,1fr)_480px]">
			<section className="relative hidden overflow-hidden bg-[#17351f] lg:flex lg:flex-col lg:justify-between">
				<div className="absolute -right-32 -top-32 size-[420px] rounded-full border border-white/10" />
				<div className="absolute -bottom-48 -left-32 size-[520px] rounded-full border border-white/10" />
				<div className="relative p-10 xl:p-14">
					<Link to="/sign-in" className="inline-flex items-center gap-3">
						<span className="flex size-10 items-center justify-center rounded-xl bg-[#cce9d3] text-[#285d36]">
							<ShieldCheck size={23} weight="duotone" />
						</span>
						<span>
							<span className="block text-base font-800 text-white">
								Frankwell
							</span>
							<span className="block text-[11px] font-700 text-white/50">
								Credit Union
							</span>
						</span>
					</Link>
				</div>
				<div className="relative max-w-xl px-10 pb-20 xl:px-14">
					<p className="text-sm font-700 text-[#b9dfc2]">
						Banking, made personal.
					</p>
					<h2 className="mt-4 text-4xl font-800 leading-tight tracking-tight text-white xl:text-5xl">
						A simpler way to stay on top of your money.
					</h2>
					<p className="mt-5 max-w-lg text-sm leading-7 text-white/60">
						View balances, schedule payments and track your spending in one
						place.
					</p>
					<div className="mt-9 flex flex-wrap gap-3">
						{["Account alerts", "Bill pay", "Transfers"].map((item) => (
							<span
								key={item}
								className="rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-700 text-white/70"
							>
								{item}
							</span>
						))}
					</div>
				</div>
				<div className="relative flex items-center gap-2 px-10 pb-8 text-xs font-700 text-white/40 xl:px-14">
					<LockKey size={15} />
					Account data stays on this device
				</div>
			</section>
			<section className="flex min-h-screen flex-col">
				<div className="flex items-center justify-between px-5 py-5 sm:px-8 lg:justify-end lg:px-12">
					<Link to="/sign-in" className="flex items-center gap-2 lg:hidden">
						<span className="flex size-8 items-center justify-center rounded-lg bg-[#cce9d3] text-[#285d36]">
							<ShieldCheck size={19} weight="duotone" />
						</span>
						<span className="text-sm font-800">Frankwell</span>
					</Link>
					<Link
						to={isSignUp ? "/sign-in" : "/sign-up"}
						className="inline-flex items-center gap-1.5 text-xs font-800 text-gray-500 hover:text-gray-900"
					>
						{isSignUp
							? "Already a member? Sign in"
							: "New to Frankwell? Join us"}
						<ArrowRight size={15} />
					</Link>
				</div>
				<div className="mx-auto flex w-full max-w-md flex-1 items-center px-5 py-8 sm:px-8 lg:px-10">
					<div className="w-full">
						<div className="mb-8">
							<p className="text-xs font-800 uppercase tracking-[0.12em] text-[#397747]">
								{eyebrow}
							</p>
							<h1 className="mt-2 text-2xl font-800 tracking-tight text-gray-900 sm:text-3xl">
								{title}
							</h1>
							<p className="mt-2 text-sm leading-6 text-gray-500">
								{description}
							</p>
						</div>
						{children}
					</div>
				</div>
				<p className="px-5 pb-6 text-center text-[11px] font-600 text-gray-400 sm:px-8">
					© 2026 Frankwell Credit Union
				</p>
			</section>
		</div>
	);
}
