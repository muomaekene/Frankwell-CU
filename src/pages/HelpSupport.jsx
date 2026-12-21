import { Link } from "react-router-dom";

const topics = [
	{
		question: "How do I make a payment or transfer?",
		answer:
			"In Pay & Transfer, choose a payment method, then select the account to pay from and the recipient. Enter the amount, date and frequency. Select Review payment to check the details, then Confirm payment to submit.",
		to: "/pay-transfer",
		action: "Go to Pay & Transfer",
	},
	{
		question: "Can I cancel a scheduled payment?",
		answer:
			"You can cancel a payment while its status is Pending. Open the payment, select Cancel scheduled payment and confirm. For a recurring payment, this also cancels all future payments in the series.",
		to: "/activity?status=Pending",
		action: "View pending payments",
	},
	{
		question: "Why did my payment fail?",
		answer:
			"Open the failed payment to see the reason. Check your available balance and the recipient’s details before submitting a new payment. If a recurring payment fails, you’ll need to set up the schedule again.",
		to: "/activity?status=Failed",
		action: "Review failed payments",
	},
	{
		question: "Where can I find a payment receipt?",
		answer:
			"Search your transactions by recipient, amount or reference number. Open the completed payment and select Download receipt or Print.",
		to: "/activity?status=Completed",
		action: "Find a completed payment",
	},
	{
		question: "How do I download a monthly statement?",
		answer:
			"In Statements & Documents, choose a statement period and select Download statement under the account you need. The current month includes only transactions posted so far.",
		to: "/statements",
		action: "View statements",
	},
	{
		question: "How do I change my password?",
		answer:
			"Open Security in Settings. Enter your current password, then choose a new password with at least 10 characters. Select Change password to save it.",
		to: "/settings/security",
		action: "Open security settings",
	},
];

export default function HelpSupport() {
	return (
		<div className="stack max-w-2xl">
			<h1>Help & Support</h1>
			<section className="panel stack">
				<h2>Can’t find your credit card?</h2>
				<p>
					Open your Visa Credit Card and select Freeze card to block new
					purchases. You can still make payments toward your balance. If you
					find your card, select Unfreeze card to use it again.
				</p>
				<Link className="action" to="/accounts/credit">
					Manage your credit card →
				</Link>
			</section>
			<h2 className="mt-3">Frequently asked questions</h2>
			{topics.map(({ question, answer, to, action }) => (
				<details key={question} className="panel">
					<summary className="cursor-pointer font-bold">{question}</summary>
					<p className="my-4 leading-relaxed">{answer}</p>
					<Link className="action" to={to}>
						{action} →
					</Link>
				</details>
			))}
		</div>
	);
}
