import { useMemo } from "react";
import { useAtomValue } from "jotai";
import { selectAtom } from "jotai/utils";
import equal from "fast-deep-equal";

import { getFigureAtom } from "../store/srcs";
import type { TFigure } from "../types";

const useFigure = (srcUid: string, figureUid: string): TFigure | null => {
	const dataAtomMemo = useMemo(() => {
		const figureAtom = getFigureAtom(srcUid, figureUid);

		return selectAtom(figureAtom, (val) => val, equal);
	}, [
		srcUid,
		figureUid,
	]);

	return useAtomValue(dataAtomMemo);
}

export default useFigure;
