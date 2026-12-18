type TCreateImageElement = (url: string) => Promise<HTMLImageElement>;

const createImageElement: TCreateImageElement = (url) => {
	return new Promise<HTMLImageElement>((resolve, reject) => {
		const img = new Image();

		img.onload = () => {
			resolve(img);
		};

		img.onerror = (error) => {
			reject(error);
		};

		img.src = url;
		if (img.complete || img.complete === undefined) {
			img.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
			img.src = url;
		}
	});
};

export default createImageElement;
