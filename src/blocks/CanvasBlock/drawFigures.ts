import type { TFigure } from "../../types";
import drawArrow from "./drawArrow";
import drawBlur from "./drawBlur";
import drawBrokenArrow from "./drawBrokenArrow";
import drawRectangle from "./drawRectangle";
import drawText from "./drawText";

const drawFigure = (crcx: CanvasRenderingContext2D, figure: TFigure) => {
	crcx.save();
	if (figure.type === 'rectangle') {
		drawRectangle(crcx, figure);
	}
	if (figure.type === 'brokenArrow') {
		drawBrokenArrow(crcx, figure);
	}
	if (figure.type === 'arrow') {
		drawArrow(crcx, figure);
	}
	if (figure.type === 'text') {
		drawText(crcx, figure);
	}
	if (figure.type === 'blur') {
		drawBlur(crcx, figure);
	}
	crcx.restore();
};

const drawFigures = (crcx: CanvasRenderingContext2D, figures: TFigure[]) => {
	for (const figure of figures) {
		drawFigure(crcx, figure);
	}
};

export default drawFigures;
