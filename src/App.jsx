import { lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AppShell from "./components/layout/AppShell";
import SignIn from "./pages/auth/SignIn";
const activityModule = () => import("./pages/Activity");
const Activity = lazy(() =>
	activityModule().then((m) => ({ default: m.Activity })),
);
const Receipt = lazy(() =>
	activityModule().then((m) => ({ default: m.Receipt })),
);
const Overview = lazy(() => import("./pages/Overview"));
const Accounts = lazy(() => import("./pages/Accounts"));
const PayTransfer = lazy(() => import("./pages/PayTransfer"));
const Statements = lazy(() => import("./pages/Statements"));
const HelpSupport = lazy(() => import("./pages/HelpSupport"));
const AccountDetails = lazy(() => import("./pages/AccountDetails"));

const SettingsLayout = lazy(() => import("./pages/settings/SettingsLayout"));
const ProfileSettings = lazy(() => import("./pages/settings/ProfileSettings"));
const SecuritySettings = lazy(
	() => import("./pages/settings/SecuritySettings"),
);
const NotificationSettings = lazy(
	() => import("./pages/settings/NotificationsSettings"),
);
const PreferencesSettings = lazy(
	() => import("./pages/settings/PreferencesSettings"),
);

export default function App() {
	return (
		<Routes>
			<Route path="/sign-in" element={<SignIn />} />
			<Route path="/sign-up" element={<SignIn key="register" signup />} />
			<Route element={<AppShell />}>
				<Route index element={<Overview />} />
				<Route path="accounts" element={<Accounts />} />
				<Route path="accounts/:accountId" element={<AccountDetails />} />
				<Route path="activity" element={<Activity />} />
				<Route path="activity/:id" element={<Receipt />} />
				<Route path="pay-transfer/:method?" element={<PayTransfer />} />
				<Route path="statements" element={<Statements />} />
				<Route path="help" element={<HelpSupport />} />
				<Route path="settings" element={<SettingsLayout />}>
					<Route index element={<Navigate to="profile" replace />} />
					<Route path="profile" element={<ProfileSettings />} />
					<Route path="security" element={<SecuritySettings />} />
					<Route path="notifications" element={<NotificationSettings />} />
					<Route path="preferences" element={<PreferencesSettings />} />
				</Route>
				<Route path="*" element={<Navigate to="/" replace />} />
			</Route>
		</Routes>
	);
}
