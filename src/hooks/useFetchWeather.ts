import { useEffect, useState } from "react";
import type { WeatherDataResponseParameters } from "../types/WeatherDataResponseParameters";

const useFetchWeather = (location: number[], units: string) => {
	const [weatherData, setWeatherData] =
		useState<WeatherDataResponseParameters | null>(null);

	useEffect(() => {
		const fetchWeather = async (location: number[], units: string) => {
			try {
				const response = await fetch(
					`https://pw-bridge.vercel.app/api/weather?lat=${location[0]}&long=${location[1]}&units=${units}`,
				);
				const weatherDataResponse = await response.json();
				setWeatherData(weatherDataResponse);
				console.log(weatherDataResponse);
			} catch {
				console.error("Could not fetch data");
			}
		};
		fetchWeather(location, units);
	}, [location, units]);
	return { weatherData };
};
export default useFetchWeather;
