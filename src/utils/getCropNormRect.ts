import type { TRect } from "../types";

type TGetCropNormRect = (
	anyRect: TRect,
	imgWidth: number,
	imgHeight: number
) => TRect;

const getCropNormRect: TGetCropNormRect = (anyRect, imgWidth, imgHeight) => {
	// Делаем чтоб x1 < x2, y1 < y2, 
	let { x1, y1, x2, y2 } = anyRect;

	if (x1 > x2) {
		[x1, x2] = [x2, x1];
	}
	if (y1 > y2) {
		[y1, y2] = [y2, y1];
	}
	// ---
	if (x1 < 0) {
		x1 = 0;
	}
	if (y1 < 0) {
		y1 = 0;
	}
	if (x2 > imgWidth) {
		x2 = imgWidth;
	}
	if (y2 > imgHeight) {
		y2 = imgHeight;
	}

	return { x1, y1, x2, y2 };
};

export default getCropNormRect;
