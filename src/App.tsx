import { useState } from "react";
import "./App.css";
import Button from "./components/Button";
import Searchbar from "./components/SearchBar";
import SettingsDialog from "./components/SettingsDialog";
import TimeContainer from "./components/TimeContainer";
import useTheme, { type Theme } from "./hooks/useTheme";
import useSearchEngine, { type SearchEngine } from "./hooks/useSearchEngine";
import useClockOptions from "./hooks/useClockOptions";
import Background from "./components/Background";
import useFetchAPOD from "./hooks/useFetchAPOD";
import InfoDialog from "./components/InfoDialog";
import WeatherContainer from "./components/WeatherContainer";
import useWeatherUnits from "./hooks/useWeatherUnits";

const App = () => {
	const { theme, setTheme } = useTheme();
	const { searchEngine, setSearchEngine } = useSearchEngine();
	const {
		isHour12Format,
		setIsHour12Format,
		isSecondsFormat,
		setIsSecondsFormat,
	} = useClockOptions();

	const { APODData } = useFetchAPOD();

	const {weatherUnits, setWeatherUnits} = useWeatherUnits();

	const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
	const [isInfoOpen, setISInfoOpen] = useState<boolean>(false);

	const applySettings = (
		theme: Theme,
		searchEngine: SearchEngine,
		hour12Format: boolean,
		secondsFormat: boolean,
		weatherUnits: string,
	) => {
		setTheme(theme);
		setSearchEngine(searchEngine);
		setIsHour12Format(hour12Format);
		setIsSecondsFormat(secondsFormat);
		setWeatherUnits(weatherUnits);
	};

	return (
		<>
			<Background src={APODData?.hdurl} alt={APODData?.explanation} />
			<section id="search-container" className="mt-50 space-y-10">
				<TimeContainer
					hour12Format={isHour12Format}
					secondsFormat={isSecondsFormat}
				/>
				<WeatherContainer units={weatherUnits}/>
				<Searchbar searchEngine={searchEngine} />
			</section>
			<section id="settings-container" className="z-50">
				<div className="fixed right-5 bottom-5">
					<Button
						icon="settings"
						isSecondary
						onClick={() => setIsSettingsOpen(true)}
					/>
					<SettingsDialog
						isDialogOpen={isSettingsOpen}
						closeDialog={() => setIsSettingsOpen(false)}
						applySettings={applySettings}
						currentTheme={theme}
						currentSearchEngine={searchEngine}
						isHour12Format={isHour12Format}
						isSecondsFormat={isSecondsFormat}
						currentWeatherUnits={weatherUnits}
					/>
				</div>
			</section>
			<section id="info-container" className="z-50">
				<div className="fixed bottom-5 left-5">
					<div className="flex items-center gap-2">
						<Button
							icon="info"
							isSecondary
							onClick={() => setISInfoOpen(true)}
						/>
						<p className="max-w-50 overflow-auto">© {APODData?.copyright}</p>
					</div>
					<InfoDialog isDialogOpen={isInfoOpen} closeDialog={() => setISInfoOpen(false)} APODData={APODData}/>
				</div>
			</section>
		</>
	);
};

export default App;
