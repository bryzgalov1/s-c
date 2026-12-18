import { atom } from "jotai";

import type { TDataUrlEntry } from "../types";
import { deleteDataUrl, getAllDataUrls, updateDataUrl } from "./db/srcUidStore";
import { srcsAtom } from "./srcs";

type TDataUrl = string;

type TDataUrlMap = {
	[srcUid: string]: TDataUrl;
};

export const dataUrlsAtom = atom<TDataUrlMap>({});

export const setDataUrlAtom = atom(null, async (get, set, payload: TDataUrlEntry) => {
	const dataUrls = get(dataUrlsAtom);

	await updateDataUrl(payload.srcUid, payload.dataUrl);

	set(dataUrlsAtom, {
		...dataUrls,
		[payload.srcUid]: payload.dataUrl,
	});
});

export const removeDataUrlAtom = atom(null, async (get, set, srcUid: string) => {
	const dataUrls = get(dataUrlsAtom);

	if (!dataUrls[srcUid]) {
		return;
	}

	try {
		await deleteDataUrl(srcUid)
	} catch (error) {
		console.log(error);
	}

	const next = {
		...dataUrls,
	};
	delete next[srcUid];

	set(dataUrlsAtom, next);
});

export const restoreDataUrlsAtom = atom(null, async (get, set) => {
	const dataUrls = get(dataUrlsAtom);

	const srcs = get(srcsAtom);

	try {
		const entries = await getAllDataUrls();

		const next: TDataUrlMap = {};

		for (const entry of entries) {
			// только srcUid из метаданных
			// уже восстановленные не трогаем — идемпотентность для StrictMode
			if (!srcs[entry.srcUid] || dataUrls[entry.srcUid]) {
				continue;
			}

			next[entry.srcUid] = entry.dataUrl;
		}

		if (Object.keys(next).length === 0) {
			return;
		}

		set(dataUrlsAtom, {
			...dataUrls,
			...next,
		});
	} catch (error) {
		console.log(error);
	}
});
