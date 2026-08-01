import { useEffect, useState } from "react";

export type APODResponse = {
	copyright: string;
	date: string;
	explanation: string;
	hdurl: string;
	media_type: string;
	service_version: string;
	title: string;
	url: string;
};

const useFetchAPOD = () => {
    const [APODData, setAPODData] = useState<APODResponse>();
	useEffect(() => {
		const fetchAPOD = async () => {
			const response = await fetch("https://apod-api-response-main.vercel.app/api/apod");
            setAPODData(await response.json());
		};
        fetchAPOD();
	}, []);
    return {APODData}
};
export default useFetchAPOD;
