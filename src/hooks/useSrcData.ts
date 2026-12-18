import { useMemo } from "react";
import { useAtomValue } from "jotai";
import { selectAtom } from "jotai/utils";
import equal from "fast-deep-equal";

import { getSrcDataAtom } from "../store/srcs";
import type { TSrcData } from "../types";

function useSrcData(srcUid: string): TSrcData | null {
	const dataAtomMemo = useMemo(() => {
		const srcDataAtom = getSrcDataAtom(srcUid);

		return selectAtom(srcDataAtom, (val) => val, equal);
	}, [
		srcUid,
	]);

	return useAtomValue(dataAtomMemo);
}

export default useSrcData;
