import useClock from "../hooks/useClock";

type TimeContainerProps = {
	hour12Format: boolean,
	secondsFormat: boolean,
}

const TimeContainer = ({hour12Format, secondsFormat}: TimeContainerProps) => {
	const {time, date} = useClock(hour12Format, secondsFormat);

	return (
		<div className="space-y-2 text-center">
			<h1 className="text-5xl font-bold lg:text-7xl">{time}</h1>
			<p className="text-xl lg:text-3xl">{date}</p>
		</div>
	);
};
export default TimeContainer;
