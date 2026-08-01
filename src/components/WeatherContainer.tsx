import useFetchLocation from "../hooks/useFetchLocation";
import useFetchWeather from "../hooks/useFetchWeather";
import Button from "./Button";

type WeatherContainerProps = {
	units: string;
};

const WeatherContainer = ({ units }: WeatherContainerProps) => {
	const { location, fetchLocation } = useFetchLocation();
	const { weatherData } = useFetchWeather(location, units);

	if (!weatherData) return;

	return (
		<div
			className="bg-on-bg/60 dark:bg-on-bg-dark/60 mx-auto flex w-fit items-center justify-center gap-2 rounded-3xl p-2 backdrop-blur-3xl transition-all duration-300 ease-in-out hover:scale-110 hover:cursor-pointer"
			onClick={() => open("https://es1228.github.io/OpenSky/")}
		>
			<img
				src={`${import.meta.env.BASE_URL}/WeatherIcons/${weatherData.currently.icon}.svg`}
				alt={weatherData.currently.summary}
				className="h-5 w-5 md:h-10 md:w-10"
			/>
			<p className="my-auto text-xs md:text-base">
				{Math.round(weatherData.currently.temperature)}°{units === "ca" ? "C" : "F"} •{" "}
				{weatherData.currently.summary} •{" "}
				{weatherData.flags.nearestCity},{" "}
				{weatherData.flags.nearestCountry}
			</p>
			<div
				onClick={(e) => e.stopPropagation()}
				className="bg-text dark:bg-text-dark mb-0 ml-2 h-10 w-px rounded-3xl"
			></div>
			<Button icon="my_location" stopPropagation onClick={fetchLocation} />
		</div>
	);
};
export default WeatherContainer;
