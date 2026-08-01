type ToggleProps = {
	text: string;
	isChecked: boolean;
    handleChange: () => void;
};

const Toggle = ({ text, isChecked, handleChange }: ToggleProps) => {
	return (
		<label className="inline-flex cursor-pointer items-center gap-2">
			<input
				type="checkbox"
				value=""
				checked={isChecked}
				className="peer sr-only"
                onChange={handleChange}
			/>
			<div className="bg-on-bg-secondary/60 dark:bg-on-bg-dark-secondary/60 peer peer-checked:bg-primary/60 relative h-5 w-9 rounded-full after:absolute after:inset-s-0.5 after:top-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full backdrop-blur-3xl"></div>
			<p>{text}</p>
		</label>
	);
};
export default Toggle;
