import { useEffect, useState } from "react";

export type SearchEngine = "google" | "bing" | "duckduckgo";

const useSearchEngine = () => {
	const getSavedValue = (key: string, defaultValue: SearchEngine) => {
		if (typeof window === "undefined") return defaultValue;
		try {
			const saved = localStorage.getItem(key);
			return saved ? JSON.parse(saved) : defaultValue;
		} catch {
			return defaultValue;
		}
	};

	const [searchEngine, setSearchEngine] = useState<SearchEngine>(() =>
		getSavedValue("searchEngine", "google"),
	);

	useEffect(() => {
		localStorage.setItem("searchEngine", JSON.stringify(searchEngine));
	}, [searchEngine]);

	return { searchEngine, setSearchEngine };
};
export default useSearchEngine;
