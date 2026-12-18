import { atom } from "jotai";

type TLoading = {
	[loadingUid: string]: true;
};

const loadingAtom = atom<TLoading>({});

const addLoadingAtom = atom(null, (get, set, loadingUid: string) => {
	set(loadingAtom, {
		...get(loadingAtom),
		[loadingUid]: true,
	});
});

const removeLoadingAtom = atom(null, (get, set, loadingUid: string) => {
	const loading = get(loadingAtom);

	if (loading[loadingUid]) {
		const newLoading = {
			...loading,
		};
		delete newLoading[loadingUid];

		set(loadingAtom, newLoading);
	}
});

export {
	loadingAtom,
	addLoadingAtom,
	removeLoadingAtom,
};
