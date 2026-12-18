import { atomWithStorage, createJSONStorage } from "jotai/utils";

import type { TSrcs } from "../../types";

const initialValue: TSrcs = {};

export const srcsAtom = atomWithStorage<TSrcs>(
	's-c--srcs',
	initialValue,
	createJSONStorage(() => window.localStorage),
	{
		getOnInit: true,
	},
);
