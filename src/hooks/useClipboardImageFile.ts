import { useCallback, useEffect, useState } from 'react';
import useBeep from './useBeep';
import useIsMounted from './useIsMounted';
import getImageFileFromClipboard from '../utils/getImageFileFromClipboard';

type TFileData = File | null;
type TUse = () => {
	fileData: TFileData;
	clear: () => void;
};

const useClipboardImageFile: TUse = () => {

	const { info } = useBeep();

	const [fileData, setFileData] = useState<TFileData>(null);

	const isMounted = useIsMounted();

	const clear = useCallback(() => {
		setFileData(null);
	}, []);

	useEffect(() => {
		const onPaste = (event: ClipboardEvent) => {
			if (!event.clipboardData) {
				return;
			}
			const file: TFileData = getImageFileFromClipboard(event.clipboardData.items);
			if (file !== null) {
				if (isMounted()) {
					setFileData(file);
				}
			} else {
				info('Пусто!');
			}
		};

		document.addEventListener('paste', onPaste);
		return () => {
			document.removeEventListener('paste', onPaste);
		};
	}, [
		isMounted,
		info,
	]);

	return {
		fileData,
		clear,
	};
};

export default useClipboardImageFile;
