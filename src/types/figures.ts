import type {
	TCSSPropertyColor,
	TCSSPropertyNumber,
} from "./base";

export type TRect = {
	x1: number;
	y1: number;
	x2: number;
	y2: number;
};

type TFigureItem<TFigureType extends string, TFigureData> = {
	uid: string;
	type: TFigureType;
	rect: TRect;
	data: TFigureData;
};

export type TFigureRectangle = TFigureItem<'rectangle', {
	borderWidth: TCSSPropertyNumber;
	borderColor: TCSSPropertyColor;
}>;

export type TFigureArrow = TFigureItem<'arrow', {
	color: TCSSPropertyColor;
	width: TCSSPropertyNumber;
}>;

export type TFigureBrokenArrow = TFigureItem<'brokenArrow', {
	color: TCSSPropertyColor;
	width: TCSSPropertyNumber;
}>;

export type TFigureText = TFigureItem<'text', {
	text: string;
	color: TCSSPropertyColor;
	fontSize: TCSSPropertyNumber;
}>;

export type TFigureBlur = TFigureItem<'blur', Record<string, never>>;

export type TFigure = TFigureRectangle | TFigureArrow | TFigureBrokenArrow | TFigureText | TFigureBlur;

export type TFigurePost = Omit<TFigure, 'uid'>;
