export function download(file, lines) {
	const url = URL.createObjectURL(
		new Blob(
			[
				[
					"FRANKWELL CREDIT UNION · FICTIONAL ACCOUNT · NO REAL FUNDS",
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
