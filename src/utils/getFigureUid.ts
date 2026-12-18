import type { TFigure } from "../types";

const getFigureUid = (type: string, figures: TFigure[]) => {
	const figuresByType = figures.filter(x => x.type === type);

	let maxNum = 0;

	for (const figure of figuresByType) {
		const [, numStr] = figure.uid.split(' ');
		const num = +numStr;
		if (num > maxNum) {
			maxNum = num;
		}
	}

	return `${type} ${maxNum + 1}`;
};

export default getFigureUid;
