import { useEffect, useRef } from 'react';

type TArrowKey = 'LEFT' | 'RIGHT' | 'UP' | 'DOWN';

const ARROW_KEY_MAP: Record<string, TArrowKey> = {
	ArrowLeft: 'LEFT',
	ArrowRight: 'RIGHT',
	ArrowUp: 'UP',
	ArrowDown: 'DOWN',
};

type TOptions = {
	shiftKey: boolean;
};

type TCallback = (key: TArrowKey, opt: TOptions) => void;

// Стрелки в полях ввода управляют кареткой и инкрементом (InputNumber),
// перехватывать их нельзя.
const isEditableTarget = (target: EventTarget | null) => {
	if (!(target instanceof HTMLElement)) {
		return false;
	}

	const tagName = target.tagName;

	return (
		target.isContentEditable ||
		tagName === 'INPUT' ||
		tagName === 'TEXTAREA' ||
		tagName === 'SELECT'
	);
};

const useArrows = (callback: TCallback) => {
	const callbackRef = useRef(callback);

	useEffect(() => {
		callbackRef.current = callback;
	}, [callback]);

	useEffect(() => {
		const keydown = (event: KeyboardEvent) => {
			const key = ARROW_KEY_MAP[event.key];
			if (!key) {
				return;
			}

			// Не трогаем поля ввода и браузерные сочетания (Alt+Left = «назад»).
			if (isEditableTarget(event.target)) {
				return;
			}
			if (event.ctrlKey || event.metaKey || event.altKey) {
				return;
			}

			event.preventDefault();

			const shiftKey = event.shiftKey;

			const opt: TOptions = {
				shiftKey,
			};

			callbackRef.current(key, opt);
		};

		window.document.addEventListener('keydown', keydown);

		return () => {
			window.document.removeEventListener('keydown', keydown);
		};
	}, []);
};

export default useArrows;
