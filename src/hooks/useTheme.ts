import { useEffect, useState } from "react";

export type Theme = "light" | "dark" | "system";

const useTheme = () => {
	const getSavedValue = (key: string, defaultValue: Theme) => {
		if (typeof window === "undefined") return defaultValue;
		try {
			const saved = localStorage.getItem(key);
			return saved ? JSON.parse(saved) : defaultValue;
		} catch {
			return defaultValue;
		}
	};

	const [theme, setTheme] = useState<Theme>(() =>
		getSavedValue("theme", "system"),
	);

	useEffect(() => {
		const root = document.documentElement;
		const isDark = theme === "dark";

		root.classList.toggle("dark", isDark);
		root.classList.toggle("light", !isDark);

		if (theme === "system")
			if (window.matchMedia("(prefers-color-scheme: dark)").matches)
				root.classList.add("dark");
			else root.classList.add("light");

		localStorage.setItem("theme", theme);
	}, [theme]);

	return { theme, setTheme };
};
export default useTheme;
