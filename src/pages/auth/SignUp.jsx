import { useState } from "react";
import { CheckCircle, Eye, EyeSlash, ArrowRight } from "@phosphor-icons/react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthInput from "../../components/auth/AuthInput";
import Button from "../../components/ui/Button";

export default function SignUp() {
	const [showPassword, setShowPassword] = useState(false);
	const navigate = useNavigate();
	return (
		<AuthLayout
			eyebrow="Get started"
			title="Create your account"
			description="Join Frankwell and get a simpler, more secure way to manage your money."
		>
			<form
				onSubmit={(e) => {
					e.preventDefault();
					navigate("/");
				}}
				className="space-y-4"
			>
				<div className="grid gap-4 sm:grid-cols-2">
					<AuthInput
						label="First name"
						placeholder="Johnny"
						autoComplete="given-name"
						required
					/>
					<AuthInput
						label="Last name"
						placeholder="Downey"
						autoComplete="family-name"
						required
					/>
				</div>
				<AuthInput
					label="Email address"
					type="email"
					placeholder="you@example.com"
					autoComplete="email"
					required
				/>
				<AuthInput
					label="Username"
					placeholder="Choose a username"
					autoComplete="username"
					hint="Use 6–20 characters. Letters and numbers only."
					required
				/>
				<label className="block">
					<span className="mb-2 block text-xs font-800 text-gray-700">
						Password
					</span>
					<div className="relative">
						<input
							type={showPassword ? "text" : "password"}
							placeholder="Create a password"
							autoComplete="new-password"
							minLength={8}
							required
							className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-3 pr-11 text-sm outline-none placeholder:text-gray-300 focus:border-[#8fc29a] focus:ring-4 focus:ring-[#dff0e2]"
						/>
						<button
							type="button"
							onClick={() => setShowPassword((v) => !v)}
							className="absolute right-0 top-0 flex h-full w-11 items-center justify-center text-gray-400"
							aria-label="Toggle password visibility"
						>
							{showPassword ? <EyeSlash size={19} /> : <Eye size={19} />}
						</button>
					</div>
				</label>
				<div className="space-y-2 rounded-xl bg-white p-3.5 ring-1 ring-gray-200">
					{["At least 8 characters", "One uppercase letter", "One number"].map(
						(rule) => (
							<div
								key={rule}
								className="flex items-center gap-2 text-[11px] font-700 text-gray-400"
							>
								<CheckCircle size={15} weight="duotone" />
								{rule}
							</div>
						),
					)}
				</div>
				<label className="flex cursor-pointer items-start gap-2.5 pt-1">
					<input
						type="checkbox"
						required
						className="mt-0.5 size-4 accent-[#397747]"
					/>
					<span className="text-[11px] leading-5 font-600 text-gray-500">
						I agree to the Frankwell Terms of Service and Privacy Policy.
					</span>
				</label>
				<Button type="submit" className="w-full py-3">
					Create account <ArrowRight size={17} weight="bold" />
				</Button>
			</form>
			<p className="mt-7 text-center text-sm font-600 text-gray-500">
				Already a member?{" "}
				<Link to="/sign-in" className="font-800 text-[#397747] hover:underline">
					Sign in
				</Link>
			</p>
		</AuthLayout>
	);
}
