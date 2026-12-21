import { Navigate, useLocation } from "react-router-dom";
import { Suspense, useEffect } from "react";
import { useBank } from "../../BankContext";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import MobileBottomNav from "./MobileBottomNav";

export default function AppShell() {
	const { user } = useBank();
	const { pathname } = useLocation();
	useEffect(() => {
		window.scrollTo(0, 0);
	}, [pathname]);
	if (!user) return <Navigate to="/sign-in" replace />;
	return (
		<div className="min-h-screen bg-[#f5f7f5]">
			<Sidebar />
			<div className="lg:pl-64">
				<Topbar />
				<main className="mx-auto max-w-[1440px] px-4 pb-24 pt-7 sm:px-6 lg:px-10 lg:pb-10 lg:pt-9">
					<div className="enter" key={user + pathname}>
						<Suspense
							fallback={
								<p role="status" className="muted py-6">
									Loading page…
								</p>
							}
						>
							<Outlet />
						</Suspense>
					</div>
				</main>
			</div>
			<MobileBottomNav />
		</div>
	);
}
