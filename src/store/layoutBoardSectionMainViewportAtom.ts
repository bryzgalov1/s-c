import { atom } from "jotai";

import type { TSize } from "../types";

export const layoutBoardSectionMainViewportAtom = atom<TSize | null>(null);
