import { useEffect, useState } from "react";

const useClockOptions = () => {
	const getSavedValue = (key: string, defaultValue: boolean) => {
		if (typeof window === "undefined") return defaultValue;
		try {
			const saved = localStorage.getItem(key);
			return saved ? JSON.parse(saved) : defaultValue;
		} catch {
			return defaultValue;
		}
	};
	const [isHour12Format, setIsHour12Format] = useState<boolean>(() =>
		getSavedValue("isHour12Format", true),
	);

	useEffect(() => {
		localStorage.setItem("isHour12Format", JSON.stringify(isHour12Format));
	}, [isHour12Format]);

	const [isSecondsFormat, setIsSecondsFormat] = useState<boolean>(() =>
		getSavedValue("isSecondsFormat", true),
	);

	useEffect(() => {
		localStorage.setItem(
			"isSecondsFormat",
			JSON.stringify(isSecondsFormat),
		);
	}, [isSecondsFormat]);

	return {
		isHour12Format,
		setIsHour12Format,
		isSecondsFormat,
		setIsSecondsFormat,
	};
};
export default useClockOptions;
