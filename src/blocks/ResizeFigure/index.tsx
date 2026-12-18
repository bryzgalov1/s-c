import { memo, useCallback, useState } from 'react';
import { useAtomValue, useSetAtom } from 'jotai';

import DragBlock from '../DragBlock';
import Rectangle from './Rectangle';
import type { TPosition } from '../../types';
import type { TRect } from '../../types';
import Pointer from './Pointer';
import { dragFigureAtom } from '../../store/dragFigureAtom';
import useArrows from '../../hooks/useArrows';

export type TResizePart = 'rect' | 'x1y1' | 'x2y1' | 'x2y2' | 'x1y2';

// Шаг изменения размеров по стрелке, px
const STEP = 1;
// Увеличенный шаг при зажатом Shift, px
const STEP_SHIFT = 10;

type TProps = {
	rect: TRect;
	setRect: (rect: TRect) => void;
	parts?: TResizePart[]
};

const ResizeFigure = (props: TProps) => {
	const {
		rect,
		setRect,
		parts = ['rect', 'x1y1', 'x2y1', 'x2y2', 'x1y2'],
	} = props;

	const setDragFigure = useSetAtom(dragFigureAtom);
	const dragFigure = useAtomValue(dragFigureAtom);

	const setPoint = (data: Partial<TRect>) => {
		const { x1, y1, x2, y2 } = data;
		setRect({
			x1: x1 ?? rect.x1,
			y1: y1 ?? rect.y1,
			x2: x2 ?? rect.x2,
			y2: y2 ?? rect.y2,
		});
	};

	const setRectangle = (defx: number, defy: number) => {
		setRect({
			x1: rect.x1 + defx,
			y1: rect.y1 + defy,
			x2: rect.x2 + defx,
			y2: rect.y2 + defy,
		});
	};

	const rectanglePosition = (() => {
		const x = rect.x1 < rect.x2 ? rect.x1 : rect.x2;
		const y = rect.y1 < rect.y2 ? rect.y1 : rect.y2;
		return [x, y] as TPosition;
	})();

	type TFocusedPart = 'rect' | 'x1y1' | 'x2y1' | 'x2y2' | 'x1y2';

	const [focusedPart, setFocusedPart] = useState<TFocusedPart>('rect');

	const setDragCallback = useCallback((key: TFocusedPart, bool: boolean) => {
		setDragFigure(bool);
		setFocusedPart(key);
	}, [
		setDragFigure,
	]);

	useArrows((key, opt) => {
		const step = opt.shiftKey ? STEP_SHIFT : STEP;

		const { x1, y1, x2, y2 } = rect;

		const newRect = (() => {
			if (focusedPart === "rect") {
				switch (key) {
					case 'LEFT':
						return {
							...rect,
							x1: x1 - step,
							x2: x2 - step,
						};
					case 'RIGHT':
						return {
							...rect,
							x1: x1 + step,
							x2: x2 + step,
						};
					case 'UP':
						return { x1, y1: y1 - step, x2, y2: y2 - step };
					case 'DOWN':
						return { x1, y1: y1 + step, x2, y2: y2 + step };
				}
			}
			if (focusedPart === "x1y1") {
				switch (key) {
					case 'LEFT':
						return { x1: x1 - step, y1, x2, y2 };
					case 'RIGHT':
						return { x1: x1 + step, y1, x2, y2 };
					case 'UP':
						return { x1, y1: y1 - step, x2, y2 };
					case 'DOWN':
						return { x1, y1: y1 + step, x2, y2 };
				}
			}
			if (focusedPart === "x2y1") {
				switch (key) {
					case 'LEFT':
						return { x1, y1, x2: x2 - step, y2 };
					case 'RIGHT':
						return { x1, y1, x2: x2 + step, y2 };
					case 'UP':
						return { x1, y1: y1 - step, x2, y2 };
					case 'DOWN':
						return { x1, y1: y1 + step, x2, y2 };
				}
			}
			if (focusedPart === "x2y2") {
				switch (key) {
					case 'LEFT':
						return { x1, y1, x2: x2 - step, y2 };
					case 'RIGHT':
						return { x1, y1, x2: x2 + step, y2 };
					case 'UP':
						return { x1, y1, x2, y2: y2 - step };
					case 'DOWN':
						return { x1, y1, x2, y2: y2 + step };
				}
			}
			if (focusedPart === "x1y2") {
				switch (key) {
					case 'LEFT':
						return { x1: x1 - step, y1, x2, y2 };
					case 'RIGHT':
						return { x1: x1 + step, y1, x2, y2 };
					case 'UP':
						return { x1, y1, x2, y2: y2 - step };
					case 'DOWN':
						return { x1, y1, x2, y2: y2 + step };
				}
			}
			return null;
		})();

		if (newRect) {
			setRect(newRect);
		}
	});

	const zIndex = 999;

	return (
		<>
			<DragBlock
				position={rectanglePosition}
				setPosition={([x, y]) => {
					const defx = x - rectanglePosition[0];
					const defy = y - rectanglePosition[1];
					setRectangle(defx, defy);
				}}
				setDrag={(bool) => {
					setDragCallback('rect', bool);
				}}
				zIndex={zIndex}
			>
				<Rectangle
					rect={rect}
					drag={dragFigure}
					focused={focusedPart === 'rect'}
				/>
			</DragBlock>
			{parts.includes('x1y1') && (
				<DragBlock
					position={[rect.x1, rect.y1]}
					setPosition={([x1, y1]) => {
						setPoint({ x1, y1 });
					}}
					setDrag={(bool) => {
						setDragCallback('x1y1', bool);
					}}
					zIndex={zIndex}
				>
					<Pointer
						drag={dragFigure}
						visible={true}
						focused={focusedPart === 'x1y1'}
					/>
				</DragBlock>
			)}
			{parts.includes('x2y1') && (
				<DragBlock
					position={[rect.x2, rect.y1]}
					setPosition={([x2, y1]) => {
						setPoint({ x2, y1 });
					}}
					setDrag={(bool) => {
						setDragCallback('x2y1', bool);
					}}
					zIndex={zIndex}
				>
					<Pointer
						drag={dragFigure}
						visible={true}
						focused={focusedPart === 'x2y1'}
					/>
				</DragBlock>
			)}
			{parts.includes('x2y2') && (
				<DragBlock
					position={[rect.x2, rect.y2]}
					setPosition={([x2, y2]) => {
						setPoint({ x2, y2 });
					}}
					setDrag={(bool) => {
						setDragCallback('x2y2', bool);
					}}
					zIndex={zIndex}
				>
					<Pointer
						drag={dragFigure}
						visible={true}
						focused={focusedPart === 'x2y2'}
					/>
				</DragBlock>
			)}
			{parts.includes('x1y2') && (
				<DragBlock
					position={[rect.x1, rect.y2]}
					setPosition={([x1, y2]) => {
						setPoint({ x1, y2 });
					}}
					setDrag={(bool) => {
						setDragCallback('x1y2', bool);
					}}
					zIndex={zIndex}
				>
					<Pointer
						drag={dragFigure}
						visible={true}
						focused={focusedPart === 'x1y2'}
					/>
				</DragBlock>
			)}
		</>
	);
};

export default memo(ResizeFigure);

