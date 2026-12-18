import { atom } from 'jotai';

import { srcsAtom } from './atoms';
import type { TFigure, TFigurePost, TRect } from '../../types';
import getFigureUid from '../../utils/getFigureUid';
import type { TSrcs } from '../../types';

export const addFigureAtom = atom(null, (get, set, srcUid: string, figurePost: TFigurePost) => {
	const srcs = get(srcsAtom);
	const src = srcs[srcUid];

	if (!src) {
		return null;
	}

	const uid = getFigureUid(figurePost.type, src.figures);

	const figure = {
		uid,
		...figurePost,
	} as TFigure;

	const figures = (() => {
		if (figure.type === "blur") {
			return [
				figure,
				...src.figures,
			];
		}
		return [
			...src.figures,
			figure,
		];
	})();

	const newSrcs: TSrcs = {
		...srcs,
		[srcUid]: {
			...src,
			figures,
		},
	};

	set(srcsAtom, newSrcs);

	return uid;
});

export const removeFigureAtom = atom(null, (get, set, srcUid: string, figureUid: string) => {
	const srcs = get(srcsAtom);
	const src = srcs[srcUid];

	if (!src) {
		return;
	}

	const figures = src.figures.filter((figure) => {
		if (figure.uid === figureUid) {
			return false;
		}
		return true;
	})

	const newSrcs: TSrcs = {
		...srcs,
		[srcUid]: {
			...src,
			figures,
		},
	};

	set(srcsAtom, newSrcs);
});

export const setFigureRectAtom = atom(null, (get, set, srcUid: string, figureUid: string, rect: TRect) => {
	const srcs = get(srcsAtom);
	const src = srcs[srcUid];

	if (!src) {
		return;
	}

	const figures = src.figures.map((item) => {
		if (item.uid === figureUid) {
			return {
				...item,
				rect,
			};
		}
		return item;
	})

	const newSrcs: TSrcs = {
		...srcs,
		[srcUid]: {
			...src,
			figures,
		},
	};

	set(srcsAtom, newSrcs);
});

export const setFigureAtom = atom(null, (get, set, srcUid: string, figure: TFigure) => {
	const srcs = get(srcsAtom);
	const src = srcs[srcUid];

	if (!src) {
		return;
	}

	const figures = src.figures.map((item) => {
		if (item.uid === figure.uid) {
			return {
				...figure,
			};
		}
		return item;
	})

	const newSrcs: TSrcs = {
		...srcs,
		[srcUid]: {
			...src,
			figures,
		},
	};

	set(srcsAtom, newSrcs);
});

export const setFigureUpAtom = atom(null, (get, set, srcUid: string, figureUid: string) => {
	const srcs = get(srcsAtom);
	const src = srcs[srcUid];

	if (!src) {
		return;
	}

	const figureIndex = src.figures.findIndex((figure) => figure.uid === figureUid);

	// фигура не найдена или уже на самом верху
	if (figureIndex === -1 || figureIndex === src.figures.length - 1) {
		return;
	}

	const figures = [...src.figures];

	[figures[figureIndex], figures[figureIndex + 1]] = [figures[figureIndex + 1], figures[figureIndex]];

	const newSrcs: TSrcs = {
		...srcs,
		[srcUid]: {
			...src,
			figures,
		},
	};

	set(srcsAtom, newSrcs);
});


export const setFigureDownAtom = atom(null, (get, set, srcUid: string, figureUid: string) => {
	const srcs = get(srcsAtom);
	const src = srcs[srcUid];

	if (!src) {
		return;
	}

	const figureIndex = src.figures.findIndex((figure) => figure.uid === figureUid);

	// фигура не найдена или уже в самом низу
	if (figureIndex === -1 || figureIndex === 0) {
		return;
	}

	const figures = [...src.figures];

	[figures[figureIndex], figures[figureIndex - 1]] = [figures[figureIndex - 1], figures[figureIndex]];

	const newSrcs: TSrcs = {
		...srcs,
		[srcUid]: {
			...src,
			figures,
		},
	};

	set(srcsAtom, newSrcs);
});

