import { useEffect, useRef, useState } from "react";
import Button from "./Button";
import Dropdown from "./Dropdown";
import { type Theme } from "../hooks/useTheme";
import { type SearchEngine } from "../hooks/useSearchEngine";
import Toggle from "./Toggle";

type SettingsDialogProps = {
	isDialogOpen: boolean;
	closeDialog: () => void;
	applySettings: (
		theme: Theme,
		searchEngine: SearchEngine,
		hour12Format: boolean,
		secondsFormat: boolean,
		weatherUnits: string,
	) => void;
	currentTheme: Theme;
	currentSearchEngine: SearchEngine;
	isHour12Format: boolean;
	isSecondsFormat: boolean;
	currentWeatherUnits: string;
};

const SettingsDialog = ({
	isDialogOpen,
	closeDialog,
	applySettings,
	currentTheme,
	currentSearchEngine,
	isHour12Format,
	isSecondsFormat,
	currentWeatherUnits,
}: SettingsDialogProps) => {
	const [theme, setTheme] = useState<Theme>(currentTheme);
	const [searchEngine, setSearchEngine] =
		useState<SearchEngine>(currentSearchEngine);
	const [hour12Format, setHour12Format] = useState<boolean>(isHour12Format);
	const [secondsFormat, setSecondsFormat] =
		useState<boolean>(isSecondsFormat);
	const [weatherUnits, setWeatherUnits] =
		useState<string>(currentWeatherUnits);

	// auto close if outside click
	const clickRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!isDialogOpen) return;

		const handleOutsideClick = (e: Event) => {
			if (
				clickRef.current &&
				!clickRef.current.contains(e.target as Node)
			)
				closeDialog();
		};
		document.addEventListener("mousedown", handleOutsideClick);
		return () =>
			document.removeEventListener("mousedown", handleOutsideClick);
	}, [isDialogOpen]);

	// apply
	useEffect(() => {
		applySettings(
			theme,
			searchEngine,
			hour12Format,
			secondsFormat,
			weatherUnits,
		);
	}, [theme, searchEngine, hour12Format, secondsFormat, weatherUnits]);

	return (
		<div
			className={`bg-on-bg/60 dark:bg-on-bg-dark/60 fixed top-1/2 left-1/2 z-10000 mt-0 h-screen w-screen -translate-x-1/2 -translate-y-1/2 space-y-5 overflow-auto p-8 backdrop-blur-3xl transition-all duration-300 ease-in-out lg:h-3/4 lg:w-1/2 lg:rounded-3xl ${isDialogOpen ? "pointer-events-auto visible scale-100 transform opacity-100" : "pointer-events-none invisible scale-95 transform opacity-0"} `}
			ref={clickRef}
		>
			<div className="flex items-center justify-between">
				<h1 className="text-3xl font-bold">Settings</h1>
				<Button icon="close" onClick={() => closeDialog()} />
			</div>
			<div className="space-y-2">
				<h1 className="text-xl font-bold">Theme</h1>
				<Dropdown
					values={["light", "dark", "system"]}
					displayValues={["Light", "Dark", "System"]}
					selectedValue={theme}
					handleChange={(e) =>
						setTheme(e.currentTarget.dataset.value as Theme)
					}
				/>
			</div>
			<div className="space-y-2">
				<h1 className="text-xl font-bold">Search Engine</h1>
				<Dropdown
					values={["google", "bing", "duckduckgo"]}
					displayValues={["Google", "Bing", "DuckDuckGo"]}
					selectedValue={searchEngine}
					handleChange={(e) =>
						setSearchEngine(
							e.currentTarget.dataset.value as SearchEngine,
						)
					}
				/>
			</div>
			<div className="space-y-2">
				<h1 className="text-xl font-bold">Time</h1>
				<div>
					<Toggle
						text="Use 12h Format"
						isChecked={hour12Format}
						handleChange={() => setHour12Format(!hour12Format)}
					/>
				</div>
				<div>
					<Toggle
						text="Show Seconds"
						isChecked={secondsFormat}
						handleChange={() => setSecondsFormat(!secondsFormat)}
					/>
				</div>
			</div>
			<div className="space-y-2">
				<h1 className="text-xl font-bold">Weather</h1>
				<div>
					<Toggle
						text="Use Celsius"
						isChecked={weatherUnits === "ca"}
						handleChange={() =>
							weatherUnits === "ca"
								? setWeatherUnits("us")
								: setWeatherUnits("ca")
						}
					/>
				</div>
			</div>
		</div>
	);
};
export default SettingsDialog;
