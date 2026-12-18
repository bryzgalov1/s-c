import type { TFigure } from '../../types';

type TSeparateFigures = (figures: TFigure[], focusedFigureUid: string,) => [TFigure[], TFigure[], TFigure[]];

const separateFigures: TSeparateFigures = (figures, focusedFigureUid) => {
	
	const focusedIndex = figures.findIndex((figure) => {
		return figure.uid === focusedFigureUid;
	});

	if (focusedIndex === -1) {
		return [figures, [], []];
	}

	return [
		figures.slice(0, focusedIndex),
		[figures[focusedIndex]],
		figures.slice(focusedIndex + 1),
	];
};

export default separateFigures;
