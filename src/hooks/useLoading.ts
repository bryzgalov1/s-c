import { useCallback, useMemo, useState } from "react";
import { useAtomValue, useSetAtom } from "jotai";

import getUid from "../utils/getUid";
import { addLoadingAtom, removeLoadingAtom, loadingAtom } from "../store/loadingAtom";

type TUse = (key?: string) => [
	loading: boolean,
	setLoading: (bool: boolean) => void,
];

const useLoading: TUse = (key) => {
	// uid создаётся один раз при первом рендере и больше не меняется
	const [uid] = useState(() => `${key}--${getUid()}`);

	const addLoading = useSetAtom(addLoadingAtom);
	const removeLoading = useSetAtom(removeLoadingAtom);
	const loadingMap = useAtomValue(loadingAtom);

	const setLoading = useCallback((bool: boolean) => {
		if (bool) {
			addLoading(uid);
		} else {
			removeLoading(uid);
		}
	}, [
		addLoading,
		removeLoading,
		uid,
	]);

	const loading = useMemo(() => {
		return Object.keys(loadingMap).length > 0;
	}, [
		loadingMap,
	]);

	return [
		loading,
		setLoading,
	];
};

export default useLoading;
