import { useEffect, useRef } from "react";
import Button from "./Button";
import type { APODResponse } from "../hooks/useFetchAPOD";

type InfoDialogProps = {
	isDialogOpen: boolean;
	closeDialog: () => void;
    APODData?: APODResponse;
};

const InfoDialog = ({
	isDialogOpen,
	closeDialog,
    APODData
}: InfoDialogProps) => {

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


	return (
		<div
			className={`bg-on-bg/60 dark:bg-on-bg-dark/60 fixed top-1/2 left-1/2 z-10000 mt-0 h-screen w-screen -translate-x-1/2 -translate-y-1/2 space-y-4 overflow-auto p-8 backdrop-blur-3xl transition-all duration-300 ease-in-out lg:h-2/3 lg:w-1/2 lg:rounded-3xl ${isDialogOpen ? "pointer-events-auto visible scale-100 transform opacity-100" : "pointer-events-none invisible scale-95 transform opacity-0"} `}
			ref={clickRef}
		>
			<div className="flex items-center justify-between">
				<h1 className="text-3xl font-bold">Information</h1>
				<Button icon="close" onClick={() => closeDialog()} />
			</div>
            <h1>{APODData?.title}</h1>
            <p>{APODData?.explanation}</p>
		</div>
	);
};
export default InfoDialog;
