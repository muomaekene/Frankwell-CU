export function download(file, lines) {
	const url = URL.createObjectURL(
		new Blob(
			[
				[
					"FRANKWELL CREDIT UNION · LOCAL ACTIVITY · NO FUNDS MOVED",
					...lines,
				].join("\n"),
			],
			{ type: "text/plain;charset=utf-8" },
		),
	);
	const a = document.createElement("a");
	a.href = url;
	a.download = "frankwell-" + file + ".txt";
	a.click();
	setTimeout(() => URL.revokeObjectURL(url), 1000);
}
