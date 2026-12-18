import type { TRect, TSize, TSrcData } from "../../types";

// Начальная рамка кадрирования: вписана во вьюпорт с отступом, по центру изображения.
const getInitCropRect = (srcData: TSrcData, viewport: TSize): TRect => {
	const [viewportWidth, viewportHeight] = viewport;

	const padding = 40;

	const rectWidth = (srcData.width < viewportWidth ? srcData.width : viewportWidth) - padding;
	const rectHeight = (srcData.height < viewportHeight ? srcData.height : viewportHeight) - padding;

	// Ставим по центру
	const defx = Math.floor((srcData.width - rectWidth) / 2);
	const defy = Math.floor((srcData.height - rectHeight) / 2);

	return {
		x1: 0 + defx,
		y1: 0 + defy,

		x2: rectWidth + defx,
		y2: rectHeight + defy,
	};
};

export default getInitCropRect;
