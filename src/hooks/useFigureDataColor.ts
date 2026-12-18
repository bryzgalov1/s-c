import { useEffect, useState } from "react";
import { useStore } from "jotai";

import { getFigureDataColorAtom } from "../store/srcs";

type TFigureDataColor = string | null;

const useFigureDataColor = (srcUid: string, figureUid: string): TFigureDataColor => {
	const store = useStore();

	const [figureDataColor, setFigureDataColor] = useState<TFigureDataColor>(null);

	useEffect(() => {
		const figureDataColorAtom = getFigureDataColorAtom(srcUid, figureUid);

		const handleChange = () => {
			const data = store.get(figureDataColorAtom);
			setFigureDataColor(data);
		};

		const unsub = store.sub(figureDataColorAtom, handleChange);

		handleChange();

		return () => {
			unsub();
		};
	}, [
		store,
		srcUid,
		figureUid,
	]);

	return figureDataColor;
}

export default useFigureDataColor;
