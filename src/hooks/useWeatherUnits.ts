import { useEffect, useState } from "react";

const useWeatherUnits = () => {
    const getSavedValue = (key: string, defaultValue: string) => {
        if (typeof window === "undefined") return defaultValue;
        try {
            const saved = localStorage.getItem(key);
            return saved ? JSON.parse(saved) : defaultValue;
        } catch {
            return defaultValue;
        }
    };

    const [weatherUnits, setWeatherUnits] = useState<string>(() =>
        getSavedValue("weatherUnits", "ca"),
    );

    useEffect(() => {
        localStorage.setItem("weatherUnits", JSON.stringify(weatherUnits));
    }, [weatherUnits]);

    return { weatherUnits, setWeatherUnits };
};
export default useWeatherUnits;
