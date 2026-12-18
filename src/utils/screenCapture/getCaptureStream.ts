const displayMediaOptions = {
	video: {
		cursor: 'never',
		displaySurface: "monitor",
	},
	audio: false,
};

type TCaptureStream = MediaStream;
type TStopCaptureStream = () => void;

type TGetCaptureStream = () => Promise<[
	TCaptureStream,
	TStopCaptureStream,
]>;

const getCaptureStream: TGetCaptureStream = async () => {
	const captureStream = await navigator.mediaDevices.getDisplayMedia(displayMediaOptions);

	const stopCaptureStream: TStopCaptureStream = () => {
		captureStream.getTracks().forEach((track) => {
			track.stop();
		});
	};

	return [
		captureStream,
		stopCaptureStream,
	];
};

export default getCaptureStream;
