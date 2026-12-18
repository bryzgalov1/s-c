import { useCallback, useEffect, useRef } from "react";
import { type TPosition } from "../types";

const useGetPointerPosition = () => {
	const positionRef = useRef<TPosition>([0, 0]);

	const getPointerPosition = useCallback(() => {
		if (positionRef.current) {
			return positionRef.current;
		}
		return [0, 0] as TPosition;
	}, []);

	useEffect(() => {
		const pointermove = (event: PointerEvent) => {
			positionRef.current = [
				Math.trunc(event.clientX),
				Math.trunc(event.clientY),
			];
		};

		window.document.addEventListener('pointermove', pointermove);

		return () => {
			window.document.removeEventListener('pointermove', pointermove);
		};
	}, []);

	// ------------------------------

	const statusRef = useRef<'UP' | 'DOWN'>('UP');

	const getPointerStatus = useCallback(() => {
		if (statusRef.current) {
			return statusRef.current;
		}
		return 'UP';
	}, []);

	useEffect(() => {
		const pointerdown = () => {
			statusRef.current = 'DOWN';
		};
		const pointerup = () => {
			statusRef.current = 'UP';
		};

		window.document.addEventListener('pointerdown', pointerdown, { capture: true });
		window.document.addEventListener('pointerup', pointerup, { capture: true });
		window.document.addEventListener('pointercancel', pointerup, { capture: true });

		return () => {
			window.document.removeEventListener('pointerdown', pointerdown, { capture: true });
			window.document.removeEventListener('pointerup', pointerup, { capture: true });
			window.document.removeEventListener('pointercancel', pointerup, { capture: true });
		};
	}, []);

	return {
		getPointerPosition,
		getPointerStatus,
	};
};

export default useGetPointerPosition;
