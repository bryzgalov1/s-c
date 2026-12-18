import { useCallback, useEffect } from "react";
import { useSetAtom } from "jotai";

import useBeep from "./useBeep";
import useClipboardImageFile from "./useClipboardImageFile";
import readFileAsDataURL from "../utils/readFileAsDataURL";
import createImageElement from "../utils/createImageElement";
import useGoToPage from "./useGoToPage";
import useLoading from "./useLoading";
import { addSrcAtom } from "../store/srcs";

const useClipboardImage = () => {
	const { fileData: clipboardImageFile, clear } = useClipboardImageFile();

	const [, setLoading] = useLoading('clipboardImage');

	const { err } = useBeep();
	const goToPage = useGoToPage();

	const addSrc = useSetAtom(addSrcAtom);

	const initFromClipboard = useCallback(async (imageFile: File) => {
		setLoading(true);
		try {
			const dataUrl = await readFileAsDataURL(imageFile);
			const imageElement = await createImageElement(dataUrl);
			const width = imageElement.naturalWidth;
			const height = imageElement.naturalHeight;

			const newSrcUid = await addSrc({
				dataUrl: dataUrl,
				width,
				height,
				figures: [],
			});
			goToPage(`/draw/${newSrcUid}`);
		} catch (error) {
			err(String(error));
		}
		setLoading(false);
	}, [
		goToPage,
		err,
		addSrc,
		setLoading,
	]);

	useEffect(() => {
		if (clipboardImageFile) {
			clear();
			initFromClipboard(clipboardImageFile);
		}
	}, [
		clipboardImageFile,
		initFromClipboard,
		clear,
	]);
};

export default useClipboardImage;
