import test from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { createServer } from "vite";
import { createMember } from "./src/bank.js";

test("account details render for active and frozen cards and checking", async (t) => {
	const server = await createServer({
		configLoader: "native",
		server: { middlewareMode: true, hmr: false, watch: null },
		appType: "custom",
		optimizeDeps: { noDiscovery: true },
	});
	t.after(() => server.close());
	const { default: Provider } = await server.ssrLoadModule(
		"/src/BankContext.jsx",
	);
	const { default: AccountDetails } = await server.ssrLoadModule(
		"/src/pages/AccountDetails.jsx",
	);
	const member = createMember();
	// Node runs each test file in its own process. Supply only in-memory storage.
	Object.defineProperty(globalThis, "localStorage", {
		configurable: true,
		value: { getItem: () => JSON.stringify({ demo: member }) },
	});
	Object.defineProperty(globalThis, "sessionStorage", {
		configurable: true,
		value: { getItem: () => "demo" },
	});
	function render(account) {
		return renderToStaticMarkup(
			h(
				MemoryRouter,
				{ initialEntries: ["/accounts/" + account] },
				h(
					Provider,
					null,
					h(
						Routes,
						null,
						h(Route, {
							path: "/accounts/:accountId",
							element: h(AccountDetails),
						}),
					),
				),
			),
		);
	}
	assert.match(render("credit"), /Card is active/);
	member.frozen = true;
	assert.match(render("credit"), /Card is frozen/);
	assert.match(render("checking"), /Everyday Checking/);
});
