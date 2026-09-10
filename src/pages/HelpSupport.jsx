import { ChatCircleDots, EnvelopeSimple, Phone, Question } from "@phosphor-icons/react";
import Card from "../components/ui/Card";

const options = [
  ["Help center", "Find answers to common banking questions.", Question],
  ["Message us", "Send a secure message to our support team.", ChatCircleDots],
  ["Call us", "Speak with a member of our support team.", Phone],
];

export default function HelpSupport() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-700 text-gray-400">We're here to help</p>
        <h1 className="mt-1 text-2xl font-800 tracking-tight sm:text-3xl">Help & Support</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {options.map(([title, description, Icon]) => (
          <Card key={title} className="p-6">
            <div className="flex size-11 items-center justify-center rounded-xl bg-[#edf7ef] text-[#397747]">
              <Icon size={23} weight="duotone" />
            </div>
            <h2 className="mt-5 font-800">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">{description}</p>
            <a href="mailto:support@frankwell.example" className="mt-5 inline-block text-sm font-800 text-[#397747]">Contact support →</a>
          </Card>
        ))}
      </div>

      <Card className="p-6 sm:p-8">
        <div className="flex size-11 items-center justify-center rounded-xl bg-gray-50 text-gray-600">
          <EnvelopeSimple size={23} weight="duotone" />
        </div>
        <h2 className="mt-5 text-lg font-800">Have a question?</h2>
        <p className="mt-1 max-w-xl text-sm leading-6 text-gray-500">
          Tell us what you need help with and we'll point you in the right direction.
        </p>
        <a href="mailto:support@frankwell.example" className="mt-5 inline-flex rounded-xl bg-[#b9dfc2] px-4 py-2.5 text-sm font-800 text-[#17351f]">Contact support</a>
      </Card>
    </div>
  );
}