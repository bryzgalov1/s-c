import type { TFigure } from "./figures";

type TSrc = {
	srcUid: string;
	dataUrl: string;
	width: number;
	height: number;
	figures: TFigure[];
};

export type TSrcData = Omit<TSrc, 'figures'>;

export type TSrcs = {
	[srcUid: string]: TSrc;
};

export type TSrcPost = Omit<TSrc, 'srcUid'>;
