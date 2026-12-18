import { useMemo } from "react";
import { atom, useAtomValue } from "jotai";
import { selectAtom } from "jotai/utils";
import equal from "fast-deep-equal";

import { srcsAtom } from "../store/srcs";
import type { TFigure } from "../types";

type TFigureData = Pick<TFigure, 'uid' | 'type'>;

type TFigureDataMap = {
	any: TFigureData[],
	blur: TFigureData[],
};

const useFiguresData = (srcUid: string): TFigureDataMap => {
	const dataAtomMemo = useMemo(() => {
		const baseAtom = atom((get) => {
			const src = get(srcsAtom)[srcUid];

			const figuresUid: TFigureDataMap = {
				any: [],
				blur: [],
			};

			if (src) {
				for (const figure of src.figures) {
					const { uid, type } = figure;

					if (figure.type === 'blur') {
						figuresUid.blur.push({ uid, type });
					} else {
						figuresUid.any.push({ uid, type });
					}
				}
			}
			return figuresUid;
		});

		return selectAtom(baseAtom, (val) => val, equal);
	}, [
		srcUid,
	]);

	return useAtomValue(dataAtomMemo);
}

export default useFiguresData;
