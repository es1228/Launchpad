import { useEffect, useRef, useState } from "react";
import type { SearchEngine } from "../hooks/useSearchEngine";

type SearchbarProps = {
	searchEngine: SearchEngine;
};

const Searchbar = ({ searchEngine }: SearchbarProps) => {
	const [textInput, setTextInput] = useState<string>("");

	const searchRecord: Record<SearchEngine, string> = {
		google: "Google",
		bing: "Bing",
		duckduckgo: "DuckDuckGo",
	};

	const inputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.metaKey || e.altKey || e.ctrlKey || e.key.length > 1) return;
			else if (
				e.key.length === 1 &&
				document.activeElement !== inputRef.current
			) {
				inputRef.current?.focus();
			}
		};
		window.addEventListener("keydown", handleKeyDown);

		return () => window.removeEventListener("keydown", handleKeyDown);
	}, []);

	return (
		<div className="flex flex-nowrap items-center justify-center">
			<form
				onSubmit={(e) => {
					e.preventDefault();
					open(`https://${searchEngine}.com/search?q=${textInput}`);
				}}
				className="min-w-8/10 lg:min-w-2/3"
			>
				<div className="relative z-0 transition-all duration-300 ease-in-out focus-within:scale-120">
					<div className="absolute z-10 m-3">
						<span className="icon icon-rounded group-hover:icon-filled group-hover:icon-700 transition-all duration-100">
							search
						</span>
					</div>
					<input
						ref={inputRef}
						type="text"
						placeholder={`Search ${searchRecord[searchEngine]}...`}
						className="group bg-on-bg-secondary/60 dark:bg-on-bg-dark-secondary/60 text-text dark:text-text-dark mx-auto min-w-full rounded-3xl p-3 pl-11 outline-0 backdrop-blur-3xl"
						autoComplete="off"
						onChange={(e) => setTextInput(e.target.value)}
						value={textInput}
						onKeyUp={(e) =>
							e.key === "Escape" && inputRef.current?.blur()
						}
					/>
				</div>
			</form>
		</div>
	);
};
export default Searchbar;
