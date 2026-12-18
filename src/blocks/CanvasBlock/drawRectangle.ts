import { type TFigureRectangle } from "../../types";
import { type TPosition } from "../../types";
import getNormRect from "../../utils/getNormRect";

const drawRectangle = (ctx: CanvasRenderingContext2D, figure: TFigureRectangle) => {
    const {
        borderWidth,
        borderColor,
    } = figure.data;

	const { x1, y1, x2, y2 } = getNormRect(figure.rect);

    const path: TPosition[] = (() => {
        const x = x1;
        const y = y1;
        const width = x2 - x1;
        const height = y2 - y1;

        return [
            [x + width, y],
            [x + width, y + height],
            [x, y + height],

            [x, y + borderWidth],
            [x + borderWidth, y + borderWidth],
            [x + borderWidth, y + height - borderWidth],
            [x - borderWidth + width, y + height - borderWidth],
            [x - borderWidth + width, y + borderWidth],
            [x, y + borderWidth],
        ];
    })();

    ctx.beginPath();
    ctx.moveTo(x1, y1);

    for (const element of path) {
        ctx.lineTo(...element);
    }

    ctx.closePath();
    ctx.fillStyle = borderColor;
    ctx.fill();
};

export default drawRectangle;
