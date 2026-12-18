import { type TFigureText } from "../../types";
import getNormRect from "../../utils/getNormRect";

// Сначала обводка, затем заливка: обводка очерчивает границы букв
// и делает текст читаемым на любом фоне, заливка красит выбранным цветом.
const printLine = (
	context: CanvasRenderingContext2D,
	text: string,
	x: number,
	y: number,
) => {
	context.strokeText(text, x, y);
	context.fillText(text, x, y);
};

function printAtWordWrap(context: CanvasRenderingContext2D, text: string, x: number, y: number, lineHeight: number, fitWidth: number) {
	if (fitWidth <= 0) {
		printLine(context, text, x, y);
		return;
	}

	let currentLine = 0;

	for (const line of text.split('\n')) {
		if (line === '') {
			currentLine++;
			continue;
		}

		const words = line.split(' ').filter((word) => word !== '');
		let str = '';

		for (const word of words) {
			const next = str === '' ? word : `${str} ${word}`;

			if (context.measureText(next).width <= fitWidth) {
				str = next;
				continue;
			}

			// Строка заполнена — печатаем её и переходим на следующую.
			if (str !== '') {
				printLine(context, str, x, y + (lineHeight * currentLine));
				currentLine++;
			}

			if (context.measureText(word).width > fitWidth) {
				// Слово длиннее всей строки — переносим по символам.
				let chunk = '';

				for (const char of word) {
					const nextChunk = chunk + char;

					if (chunk !== '' && context.measureText(nextChunk).width > fitWidth) {
						printLine(context, chunk, x, y + (lineHeight * currentLine));
						currentLine++;
						chunk = char;
					} else {
						chunk = nextChunk;
					}
				}

				str = chunk;
			} else {
				str = word;
			}
		}

		if (str !== '') {
			printLine(context, str, x, y + (lineHeight * currentLine));
			currentLine++;
		}
	}
}

const drawText = (ctx: CanvasRenderingContext2D, figure: TFigureText) => {
	const {
		text,
		color,
		fontSize,
	} = figure.data;

	const { x1, y1, x2 } = getNormRect(figure.rect);

	const lineHeight = fontSize * 1.2;
	const fitWidth = x2 - x1;

	ctx.font = `bold ${fontSize}px serif`;
	ctx.textBaseline = 'top';
	ctx.lineJoin = 'round';
	ctx.fillStyle = color;
	ctx.strokeStyle = '#000';
	ctx.lineWidth = 2;

	printAtWordWrap(ctx, text, x1, y1, lineHeight, fitWidth);
};

export default drawText;
