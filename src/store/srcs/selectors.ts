import { atom } from "jotai";

import { srcsAtom } from "./atoms";
import { dataUrlsAtom } from "../dataUrlsAtom";
import type { TSrcData } from "../../types";

export const getSrcDataAtom = (srcUid: string) => {
	return atom((get) => {
		const src = get(srcsAtom)[srcUid];

		if (!src) {
			return null;
		}

		const dataUrl = get(dataUrlsAtom)[srcUid] ?? '';

		const { height, width } = src;

		const srcData: TSrcData = {
			srcUid,
			width,
			height,
			dataUrl,
		};

		return srcData;
	});
};

export const getSrcFiguresAtom = (srcUid: string) => {
	return atom((get) => {
		const src = get(srcsAtom)[srcUid];
		if (src) {
			return src.figures;
		}
		return [];
	});
};

export const getFigureAtom = (srcUid: string, figureUid: string) => {
	return atom((get) => {
		const src = get(srcsAtom)[srcUid];

		if (!src) {
			return null;
		}

		const figure = src.figures.find((figure) => {
			if (figure.uid === figureUid) {
				return true;
			}
			return false;
		})

		return figure ?? null;
	});
};

export const getFigureDataColorAtom = (srcUid: string, figureUid: string) => {
	return atom((get) => {
		const figure = get(getFigureAtom(srcUid, figureUid));

		if (figure) {
			switch (figure.type) {
				case 'text':
					return figure.data.color;
				case 'arrow':
					return figure.data.color;
				case 'rectangle':
					return figure.data.borderColor;
				case 'brokenArrow':
					return figure.data.color;
				case 'blur':
					return null;
				default:
					return null;
			}
		}

		return figure ?? null;
	});
};
