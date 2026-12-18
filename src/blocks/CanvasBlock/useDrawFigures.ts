import { useCallback, useRef } from "react";

import type { TFigure } from "../../types";
import drawFigures from "./drawFigures";
import getFiguresString from "./getFiguresString";

type TCache = {
	layer: HTMLCanvasElement;
	srcUid: string;
	figuresString: string;
};

const makeLayerData = (width: number, height: number) => {
	const layer = document.createElement('canvas');
	layer.width = width;
	layer.height = height;
	const layerCrcx = layer.getContext('2d');
	if (!layerCrcx) {
		return null;
	}
	return {
		layer,
		layerCrcx,
	};
};

type TDrawFiguresCallback = (figures: TFigure[]) => HTMLCanvasElement | null;

type TUseDrawFigures = (width: number, height: number, srcUid: string) => TDrawFiguresCallback;

const useDrawFigures: TUseDrawFigures = (width, height, srcUid) => {
	const cacheRef = useRef<TCache | null>(null);

	const drawFiguresCallback: TDrawFiguresCallback = useCallback((figures) => {
		let returnLayer: HTMLCanvasElement | null = null;

		const figuresString = getFiguresString(figures);

		try {
			if (
				cacheRef.current
				&& cacheRef.current.srcUid === srcUid
				&& cacheRef.current.figuresString === figuresString
			) {
				// console.log('drawFigures Cache');
				returnLayer = cacheRef.current.layer;
			} else {
				const layerData = makeLayerData(width, height);
				if (layerData) {
					const { layer, layerCrcx } = layerData;

					drawFigures(layerCrcx, figures);

					cacheRef.current = {
						layer,
						srcUid,
						figuresString,
					};
					// console.log('drawFigures NO Cache');
					returnLayer = layer;
				}
			}
		} catch (error) {
			console.log(error);
		}

		return returnLayer;
	}, [
		width,
		height,
		srcUid,
	]);

	return drawFiguresCallback;
};

export default useDrawFigures;
