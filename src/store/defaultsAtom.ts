import { atom } from "jotai";
import { atomWithStorage, createJSONStorage } from "jotai/utils";

import {
	DefaultBorderWidth,
	DefaultColor,
	type TCSSPropertyColor,
	type TCSSPropertyNumber,
} from "../types";

export type TFigureDefaults = {
	color: TCSSPropertyColor;
	width: TCSSPropertyNumber;
};

// Дефолтные цвет и ширина для новых фигур; переживают перезагрузку страницы.
export const defaultsAtom = atomWithStorage<TFigureDefaults>(
	's-c--defaults',
	{
		color: DefaultColor,
		width: DefaultBorderWidth,
	},
	createJSONStorage(() => window.localStorage),
	{
		getOnInit: true,
	},
);

export const setDefaultColorAtom = atom(null, (get, set, color: TCSSPropertyColor) => {
	set(defaultsAtom, {
		...get(defaultsAtom),
		color,
	});
});

export const setDefaultWidthAtom = atom(null, (get, set, width: TCSSPropertyNumber) => {
	set(defaultsAtom, {
		...get(defaultsAtom),
		width,
	});
});
