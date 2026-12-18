import { useMemo } from "react";
import { atom, useAtomValue } from "jotai";
import { selectAtom } from "jotai/utils";
import equal from "fast-deep-equal";

import { srcsAtom } from "../store/srcs";

function useSrcsUid(): string[] {
	const dataAtomMemo = useMemo(() => {
		const baseAtom = atom((get) => {
			const srcs = get(srcsAtom);
			const srcsUid = Object.keys(srcs);
			return srcsUid;
		});

		return selectAtom(baseAtom, (val) => val, equal);
	}, []);

	return useAtomValue(dataAtomMemo);
}

export default useSrcsUid;
