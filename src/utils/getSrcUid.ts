const getSrcUid = (srcs: string[], template: string): string => {
	let srcUid = template;

	let index = 0;

	while (srcs.includes(srcUid)) {
		index++;
		srcUid = `${template}--${index}`
	}

	return srcUid;
};

export default getSrcUid;


