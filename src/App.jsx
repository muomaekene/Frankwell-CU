import { Routes, Route, Navigate } from "react-router-dom";
import AppShell from "./components/layout/AppShell";
import SignIn from "./pages/auth/SignIn";
import SignUp from "./pages/auth/SignUp";
import Overview from "./pages/Overview";
import Accounts from "./pages/Accounts";
import PayTransfer from "./pages/PayTransfer";
import Statements from "./pages/Statements";
import HelpSupport from "./pages/HelpSupport";
import AccountDetails from "./pages/AccountDetails";
import Settings from "./pages/Settings";

export default function App() {
	return (
		<Routes>
			<Route path="/sign-in" element={<SignIn />} />
			<Route path="/sign-up" element={<SignUp />} />
			<Route element={<AppShell />}>
				<Route index element={<Overview />} />
				<Route path="accounts" element={<Accounts />} />
				<Route path="accounts/:accountId" element={<AccountDetails />} />
				<Route path="pay-transfer" element={<PayTransfer />} />
				<Route path="statements" element={<Statements />} />
				<Route path="help" element={<HelpSupport />} />
				<Route path="settings" element={<Settings />} />
				<Route path="*" element={<Navigate to="/" replace />} />
			</Route>
		</Routes>
	);
}
