import type { TRect } from "../types";
import createImageElement from "./createImageElement";

type TData = {
	dataUrl: string;
	width: number;
	height: number;
};

type TCropImg = (
	imgSrc: string,
	rect: TRect,
) => Promise<TData>;

const cropImg: TCropImg = async (imgSrc, rect) => {
	const imageElement = await createImageElement(imgSrc);

	const { x1, y1, x2, y2 } = rect;

	const width = x2 - x1;
	const height = y2 - y1;

	const imageFormat = 'image/png';

	const canvas = document.createElement('canvas');

	canvas.width = width;
	canvas.height = height;

	const canvasRenderingContext2D = canvas.getContext('2d');
	if (canvasRenderingContext2D === null) {
		throw Error('Error, "getContext 2d"');
	}

	// void ctx.drawImage(image, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight);
	canvasRenderingContext2D.drawImage(imageElement, x1, y1, width, height, 0, 0, width, height);

	const dataUrl = canvas.toDataURL(imageFormat);

	canvas.remove();

	const data: TData = {
		dataUrl,
		width,
		height,
	};

	return data;
};

export default cropImg;
