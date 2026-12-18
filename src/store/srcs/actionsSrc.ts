import { atom } from 'jotai';

import { srcsAtom } from './atoms';
import { removeDataUrlAtom, setDataUrlAtom } from '../dataUrlsAtom';
import type { TSrcData, TSrcPost, TSrcs } from '../../types';
import getFormatDateString from '../../utils/getFormatDateString';
import getSrcUid from '../../utils/getSrcUid';

export const addSrcAtom = atom(null, async (get, set, srcPost: TSrcPost) => {
	const srcs = get(srcsAtom);

	const formatDateString = getFormatDateString(new Date(), 'yyyy-mm-dd--hh-mi-ss');

	const srcUid = getSrcUid(Object.keys(srcs), formatDateString);

	try {
		await set(setDataUrlAtom, { srcUid, dataUrl: srcPost.dataUrl });
	} catch (error) {
		console.log('error', error);
	}

	const newSrcs: TSrcs = {
		...srcs,
		[srcUid]: {
			...srcPost,
			srcUid,
			dataUrl: '',
		},
	};

	set(srcsAtom, newSrcs);

	return srcUid;
});

export const setSrcAndEmptyFiguresAtom = atom(null, async (get, set, srcData: TSrcData) => {
	const srcs = get(srcsAtom);

	try {
		await set(setDataUrlAtom, { srcUid: srcData.srcUid, dataUrl: srcData.dataUrl });
	} catch (error) {
		console.log('error', error);
	}

	const newSrcMap: TSrcs = {
		...srcs,
		[srcData.srcUid]: {
			...srcData,
			figures: [],
			dataUrl: '',
		},
	};

	set(srcsAtom, newSrcMap);
});

export const removeSrcAtom = atom(null, async (get, set, srcUid: string) => {
	const srcs = get(srcsAtom);

	try {
		await set(removeDataUrlAtom, srcUid);
	} catch (error) {
		console.log('error', error);
	}

	if (srcs[srcUid]) {
		const newSrcs = {
			...srcs,
		};
		delete newSrcs[srcUid];
		set(srcsAtom, newSrcs);
	}
});
