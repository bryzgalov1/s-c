import { type TFigureArrow } from "../../types";

const drawArrow = (ctx: CanvasRenderingContext2D, figure: TFigureArrow) => {
	const figureData = figure.data;
	const figureRect = figure.rect;

	const { width, color } = figureData;

	const { x1: startX, y1: startY, x2: endX, y2: endY } = figureRect;
	const thickness = width;

	const fillStyle = color;
	const strokeStyle = color;

	// Arrow properties
	const headLength = 15;
	const headAngle = Math.PI / 6; // 30 degrees

	// Calculate the angle of the line
	const angle = Math.atan2(endY - startY, endX - startX);

	// Draw the main line
	ctx.beginPath();
	ctx.moveTo(startX, startY);
	ctx.lineTo(endX, endY);
	ctx.strokeStyle = strokeStyle;
	ctx.lineWidth = thickness;
	ctx.stroke();

	// Draw the arrow head
	ctx.beginPath();
	ctx.moveTo(endX, endY);
	ctx.lineTo(
		endX - headLength * Math.cos(angle - headAngle),
		endY - headLength * Math.sin(angle - headAngle)
	);
	ctx.lineTo(endX, endY);
	ctx.lineTo(
		endX - headLength * Math.cos(angle + headAngle),
		endY - headLength * Math.sin(angle + headAngle)
	);
	ctx.fillStyle = fillStyle;
	ctx.fill();
	ctx.strokeStyle = strokeStyle;
	ctx.lineWidth = thickness;
	ctx.stroke();
};

export default drawArrow;
