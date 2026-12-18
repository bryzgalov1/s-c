import { useLayoutEffect, useState } from 'react';
import type { RefObject } from 'react';
import type { TSize } from '../types';

/**
 * useElementRectSize
 */
const useElementRectSize = (elementRef: RefObject<HTMLElement | null>): TSize | null => {
	const [size, setSize] = useState<TSize | null>(null);

	useLayoutEffect(() => {
		const element = elementRef.current;

		if (!element) {
			return;
		}

		const update = () => {
			const rect = element.getBoundingClientRect();

			const scrollbarWidth = element.offsetWidth - element.clientWidth;

			setSize((prev) => {
				const newWidth = rect.width - scrollbarWidth;
				const newHeight = rect.height - scrollbarWidth;

				if (prev) {
					const [prevWidth, prevHeight] = prev;
					if (prevWidth === newWidth && prevHeight === newHeight) {
						return prev;
					}
				}

				return [
					newWidth,
					newHeight,
				];
			});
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

export default useElementRectSize;
