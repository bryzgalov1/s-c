const copyImagePngToClipboard = async (imagePngBlob: Blob) => {
    const { clipboard } = window.navigator;

    const { ClipboardItem } = window;

    if (clipboard && ClipboardItem) {
        if (clipboard.write) {
            await clipboard.write([
                new ClipboardItem({
                    'image/png': imagePngBlob,
                })
            ]);
            return;
        }
    }
    throw Error('Error, Copy Image To Clipboard');
};

export default copyImagePngToClipboard;
