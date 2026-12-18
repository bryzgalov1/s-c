type TOutputFormat = 'image/png';

type TImageElementToDataURL = (
	imageElement: HTMLImageElement,
	outputFormat?: TOutputFormat
) => Promise<string>;

const imageElementToDataURL: TImageElementToDataURL = async (imageElement, outputFormat = 'image/png') => {
	const canvas = document.createElement('canvas');
	const ctx = canvas.getContext('2d');
	if (ctx === null) {
		throw Error('Error, "getContext 2d"');
	}

	canvas.height = imageElement.naturalHeight;
	canvas.width = imageElement.naturalWidth;

	ctx.drawImage(imageElement, 0, 0);

	const dataURL = canvas.toDataURL(outputFormat);

	return dataURL;
};

export default imageElementToDataURL;
