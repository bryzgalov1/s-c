type TReadFileAsDataURL = (file: File) => Promise<string>;

const readFileAsDataURL: TReadFileAsDataURL = (file) => {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();

		reader.onload = (event) => {
			if (event.target) {
				const { result } = event.target;

				if (typeof result === 'string') {
					resolve(result);
					return;
				}
			}
			const error = Error('Что то не так.');
			reject(error);
		};

		reader.readAsDataURL(file);
	});
};

export default readFileAsDataURL;
