export default function AuthInput({ label, hint, ...props }) {
  return <label className="block"><span className="mb-2 block text-xs font-800 text-gray-700">{label}</span><input className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-300 focus:border-[#8fc29a] focus:ring-4 focus:ring-[#dff0e2]" {...props} />{hint && <span className="mt-1.5 block text-[11px] font-600 text-gray-400">{hint}</span>}</label>;
}
