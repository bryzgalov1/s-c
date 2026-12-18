import { type TFigureBlur } from "../../types";
import getNormRect from "../../utils/getNormRect";

// Размер клетки мозаики, px
const CELL_SIZE = 8;

// Нейтральная шахматка: достаточно контрастная, чтобы читаться как «скрыто»,
// но не спорит с палитрой фигур и скриншотом под ней.
const TILE_COLOR_LIGHT = '#e9e7e1';
const TILE_COLOR_DARK = '#c9c5bb';

const BORDER_COLOR = '#221f19';
const BORDER_WIDTH = 1;

let blurTile: HTMLCanvasElement | null = null;

// Тайл 2×2 клетки — «замощённая картинка», из которой собирается узор.
// Создаётся один раз: узор детерминированный и не зависит от контекста.
const getBlurTile = () => {
	if (blurTile) {
		return blurTile;
	}

	const tile = document.createElement('canvas');
	tile.width = CELL_SIZE * 2;
	tile.height = CELL_SIZE * 2;

	const tileCrcx = tile.getContext('2d');
	if (tileCrcx) {
		tileCrcx.fillStyle = TILE_COLOR_LIGHT;
		tileCrcx.fillRect(0, 0, CELL_SIZE * 2, CELL_SIZE * 2);

		tileCrcx.fillStyle = TILE_COLOR_DARK;
		tileCrcx.fillRect(0, 0, CELL_SIZE, CELL_SIZE);
		tileCrcx.fillRect(CELL_SIZE, CELL_SIZE, CELL_SIZE, CELL_SIZE);
	}

	blurTile = tile;
	return tile;
};

const drawBlur = (ctx: CanvasRenderingContext2D, figure: TFigureBlur) => {
	const { x1, y1, x2, y2 } = getNormRect(figure.rect);

	const width = x2 - x1;
	const height = y2 - y1;

	if (width <= 0 || height <= 0) {
		return;
	}

	const pattern = ctx.createPattern(getBlurTile(), 'repeat');
	if (!pattern) {
		return;
	}

	ctx.fillStyle = pattern;
	ctx.fillRect(x1, y1, width, height);

	// Контур 1px из полос, а не strokeRect: без сглаживания линия получается чёткой
	ctx.fillStyle = BORDER_COLOR;
	ctx.fillRect(x1, y1, width, BORDER_WIDTH);
	ctx.fillRect(x1, y2 - BORDER_WIDTH, width, BORDER_WIDTH);
	ctx.fillRect(x1, y1, BORDER_WIDTH, height);
	ctx.fillRect(x2 - BORDER_WIDTH, y1, BORDER_WIDTH, height);
};

export default drawBlur;
