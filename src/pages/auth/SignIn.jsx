import { useState } from "react";
import { Eye, EyeSlash, LockKey, ArrowRight } from "@phosphor-icons/react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthInput from "../../components/auth/AuthInput";
import Button from "../../components/ui/Button";

export default function SignIn() {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const navigate = useNavigate();
  return <AuthLayout eyebrow="Welcome back" title="Sign in to your account" description="Enter your credentials to securely access your banking.">
    <form onSubmit={(e)=>{e.preventDefault();navigate("/")}} className="space-y-5">
      <AuthInput label="Username" name="username" autoComplete="username" placeholder="Enter your username" required />
      <label className="block"><div className="mb-2 flex items-center justify-between"><span className="text-xs font-800 text-gray-700">Password</span><button type="button" className="text-xs font-800 text-[#397747] hover:underline">Forgot password?</button></div><div className="relative"><input type={showPassword?"text":"password"} name="password" autoComplete="current-password" placeholder="Enter your password" required className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-3 pr-11 text-sm outline-none placeholder:text-gray-300 focus:border-[#8fc29a] focus:ring-4 focus:ring-[#dff0e2]" /><button type="button" onClick={()=>setShowPassword(v=>!v)} className="absolute right-0 top-0 flex h-full w-11 items-center justify-center text-gray-400" aria-label="Toggle password visibility">{showPassword?<EyeSlash size={19}/>:<Eye size={19}/>}</button></div></label>
      <label className="flex cursor-pointer items-center gap-2.5"><input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)} className="size-4 accent-[#397747]"/><span className="text-xs font-700 text-gray-500">Remember this device</span></label>
      <Button type="submit" className="w-full py-3">Sign in <ArrowRight size={17} weight="bold" /></Button>
    </form>
    <div className="my-7 flex items-center gap-3"><div className="h-px flex-1 bg-gray-200"/><span className="text-[10px] font-800 uppercase tracking-wider text-gray-300">Secure access</span><div className="h-px flex-1 bg-gray-200"/></div>
    <div className="rounded-xl border border-gray-200 bg-white p-3.5"><div className="flex items-start gap-3"><div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#edf7ef] text-[#397747]"><LockKey size={17} weight="duotone"/></div><p className="text-[11px] leading-5 font-600 text-gray-500">Never share your password or one-time security codes. Frankwell will never ask you for them by email or text.</p></div></div>
    <p className="mt-7 text-center text-sm font-600 text-gray-500">Don't have an account? <Link to="/sign-up" className="font-800 text-[#397747] hover:underline">Create one</Link></p>
  </AuthLayout>;
}
