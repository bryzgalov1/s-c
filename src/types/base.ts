export type TPosition = [
	x: number,
	y: number
];

export type TSize = [
	width: number,
	height: number,
];

export const CSSPropertyColorList = [
	'#FF0000',
	'#0693e3',
	'#00D084',
	'#9900EF',
	'#DB3E00',
	'#5300EB',
] as const;

export type TCSSPropertyColor = typeof CSSPropertyColorList[number];

export type TCSSPropertyNumber = number;

export const DefaultColor: TCSSPropertyColor = CSSPropertyColorList[0];
export const DefaultBorderWidth: TCSSPropertyNumber = 4;
export const DefaultFontSize: TCSSPropertyNumber = 30;
