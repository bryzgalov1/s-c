import { type TFigureBrokenArrow } from "../../types";

const drawBrokenArrow = (ctx: CanvasRenderingContext2D, figure: TFigureBrokenArrow) => {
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

	// Основная линия — ломаная «молния»: 4 звена, изломы по перпендикуляру
	const length = Math.hypot(endX - startX, endY - startY);

	const segments = Math.trunc(length / 50);
	const amp = Math.min(length / 6, 8);
	const perpX = -Math.sin(angle);
	const perpY = Math.cos(angle);

	ctx.beginPath();
	ctx.moveTo(startX, startY);
	let lastX = startX;
	let lastY = startY;
	for (let i = 1; i < segments; i++) {
		const dir = i % 2 === 0 ? -1 : 1;
		lastX = startX + ((endX - startX) * i) / segments + perpX * amp * dir;
		lastY = startY + ((endY - startY) * i) / segments + perpY * amp * dir;
		ctx.lineTo(lastX, lastY);
	}
	ctx.lineTo(endX, endY);
	ctx.strokeStyle = strokeStyle;
	ctx.lineWidth = thickness;
	ctx.stroke();

	// Draw the arrow head
	// Угол последнего звена — наконечник смотрит вдоль него
	const tipAngle = Math.atan2(endY - lastY, endX - lastX);

	ctx.beginPath();
	ctx.moveTo(endX, endY);
	ctx.lineTo(
		endX - headLength * Math.cos(tipAngle - headAngle),
		endY - headLength * Math.sin(tipAngle - headAngle)
	);
	ctx.lineTo(endX, endY);
	ctx.lineTo(
		endX - headLength * Math.cos(tipAngle + headAngle),
		endY - headLength * Math.sin(tipAngle + headAngle)
	);
	ctx.fillStyle = fillStyle;
	ctx.fill();
	ctx.strokeStyle = strokeStyle;
	ctx.lineWidth = thickness;
	ctx.stroke();
};

export default drawBrokenArrow;
