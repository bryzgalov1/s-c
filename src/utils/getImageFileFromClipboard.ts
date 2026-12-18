type TGetImageFileFromClipboard = (list: DataTransferItemList) => File | null;

const getImageFileFromClipboard: TGetImageFileFromClipboard = (list) => {
	const listLength = list.length;

	for (let index = 0; index < listLength; index++) {
		const data: DataTransferItem = list[index];

		if (
			data.kind === 'file' &&
			data.type.match('^image/.')
		) {
			const file = data.getAsFile();
			if (file) {
				return file;
			}
		}
	}

	return null;
};

export default getImageFileFromClipboard;
