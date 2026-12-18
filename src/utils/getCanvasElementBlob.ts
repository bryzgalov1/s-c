const getCanvasElementBlob = (canvas: HTMLCanvasElement) => {
	return new Promise<Blob>((resolve, reject) => {
		const type = 'image/png';

		canvas.toBlob((blob: Blob | null) => {
			if (blob) {
				resolve(blob);
			} else {
				const err = Error('Canvas toBlob');
				reject(err);
			}
		}, type);
	});
};

export default getCanvasElementBlob;
