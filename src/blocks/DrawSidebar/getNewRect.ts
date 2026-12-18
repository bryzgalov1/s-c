import type { TRect, TSize } from "../../types";
import getRandomNum from "../../utils/getRandomNum";

const getNewRect = (viewport: TSize, srcSize: TSize) => {
	const [viewportWidth, viewportHeight] = viewport;
	const [srcWidth, srcHeight] = srcSize;

	const width = (srcWidth < viewportWidth ? srcWidth : viewportWidth);
	const height = (srcHeight < viewportHeight ? srcHeight : viewportHeight);

	const percent = 50;
	const paddingWidth = Math.round((percent * width) / 100);
	const paddingHeigh = Math.round((percent * height) / 100);

	const widthRect = width - paddingWidth;
	const heightRect = height - paddingHeigh;

	// Ставим по центру
	const defx = Math.round((srcWidth - widthRect) / 2);
	const defy = Math.round((srcHeight - heightRect) / 2);

	// Случайное смещение
	const offsetX = getRandomNum(- paddingWidth / 2, paddingWidth / 2);
	const offsetY = getRandomNum(- paddingHeigh / 2, paddingHeigh / 2);

	const rect: TRect = {
		x1: Math.trunc(0 + defx + offsetX),
		y1: Math.trunc(0 + defy + offsetY),

		x2: Math.trunc(widthRect + defx + offsetX),
		y2: Math.trunc(heightRect + defy + offsetY),
	};

	return rect;
};

export default getNewRect;
