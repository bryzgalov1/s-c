import { useCallback, useEffect, useRef } from "react";

import createImageElement from "../../utils/createImageElement";

type TBackgroundCache = {
	dataUrl: string;
	width: number;
	height: number;
	layer: HTMLCanvasElement;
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

type TUseDrawDataUrl = (dataUrl: string, width: number, height: number) => () => Promise<HTMLCanvasElement | null>;

const useDrawDataUrl: TUseDrawDataUrl = (dataUrl, width, height) => {
	const backgroundCacheRef = useRef<TBackgroundCache | null>(null);

	const cancelledRef = useRef(false);

	const drawDataUrlCallback = useCallback(async () => {
		cancelledRef.current = false;
		let returnLayer: HTMLCanvasElement | null = null;

		try {
			if (
				backgroundCacheRef.current
				&& backgroundCacheRef.current.dataUrl === dataUrl
				&& backgroundCacheRef.current.width === width
				&& backgroundCacheRef.current.height === height
			) {
				// console.log('useDrawDataUrl Cache');
				returnLayer = backgroundCacheRef.current.layer;
			} else {
				const layerData = makeLayerData(width, height);
				if (layerData) {
					const { layer, layerCrcx } = layerData;
					const image = await createImageElement(dataUrl);
					if (!cancelledRef.current) {
						layerCrcx.drawImage(image, 0, 0, width, height);

						backgroundCacheRef.current = {
							dataUrl,
							width,
							height,
							layer,
						};
						// console.log('useDrawDataUrl NO Cache');
						returnLayer = layer;
					}
				}
			}
		} catch (error) {
			console.log(error);
		}

		return returnLayer;
	}, [
		dataUrl,
		width,
		height,
	]);

	useEffect(() => {
		return () => {
			cancelledRef.current = true;
		};
	}, []);

	return drawDataUrlCallback;
};

export default useDrawDataUrl;
