const getFileName = (srcUid: string, ext: string): string => {
	return `${srcUid}.${ext}`;
}

export default getFileName;
