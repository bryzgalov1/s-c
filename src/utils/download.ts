type TDownload = (data: Blob, fileName: string) => Promise<void>;

const download: TDownload = async (data, fileName) => {
    const url = window.URL.createObjectURL(data);

    const elementA = document.createElement('a');

    document.body.appendChild(elementA);
    elementA.style.display = 'none';
    elementA.href = url;
    elementA.download = fileName;

    elementA.click();

    await new Promise<void>((resolve, reject) => {
        setTimeout(() => {
            try {
                window.URL.revokeObjectURL(url);
                document.body.removeChild(elementA);
                resolve();
            } catch (error) {
                const msg = error instanceof Error ? error.message : '';
                reject(msg);
            }
        }, 0);
    });
};

export default download;
