import { useLayoutEffect, useState } from 'react';
import type { RefObject } from 'react';
import type { TSize } from '../types';

const useElementSize = (elementRef: RefObject<HTMLElement | null>): TSize | null => {
	const [size, setSize] = useState<TSize | null>(null);

	useLayoutEffect(() => {
		const element = elementRef.current;

		if (!element) {
			return;
		}

		const update = () => {
			setSize([
				element.clientWidth,
				element.clientHeight,
			]);
		};

		update();

		const observer = new ResizeObserver(update);

		observer.observe(element);

		return () => {
			observer.disconnect();
		};
	}, [
		elementRef,
	]);

	return size;
};

export default useElementSize;
