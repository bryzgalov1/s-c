import { useCallback, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import type { TPosition } from '../../types';
import DragBlock from '../DragBlock';
import useElementRectSize from '../../hooks/useElementRectSize';
import useElementSize from '../../hooks/useElementSize';

import styles from './style.module.css';

type TProps = {
	children: ReactNode;
};

const CanvasBoard = (props: TProps) => {
	const {
		children,
	} = props;

	const canvasBoardRef = useRef<HTMLDivElement | null>(null);
	const blockRef = useRef<HTMLDivElement | null>(null);

	// Вьюпорт меряем по border-box, а не clientWidth: появление скроллбаров
	// (overflow: auto) уменьшает клиентскую область, и если мерить её,
	// центрирование срабатывало бы повторно и «откатывало» блок к центру.
	const viewportSize = useElementRectSize(canvasBoardRef);
	const blockSize = useElementSize(blockRef);

	const [position, setPosition] = useState<TPosition>([0, 0]);

	// Центрируем блок при изменении viewportSize или blockSize.
	const [prevSizes, setPrevSizes] = useState({
		viewport: viewportSize,
		block: blockSize,
	});

	if (viewportSize !== prevSizes.viewport || blockSize !== prevSizes.block) {
		setPrevSizes({
			viewport: viewportSize,
			block: blockSize,
		});

		if (viewportSize && blockSize) {
			const [viewportWidth, viewportHeight] = viewportSize;
			const [blockWidth, blockHeight] = blockSize;

			setPosition([
				Math.round((viewportWidth - blockWidth) / 2),
				Math.round((viewportHeight - blockHeight) / 2),
			]);
		}
	}

	const [positionX, positionY] = position;

	// Скролл в CSS не уходит в минус: содержимое, уехавшее влево/вверх,
	// недостижимо скроллом. Поэтому координаты нормализуем: сдвигаем сцену
	// на origin так, чтобы блок всегда лежал в положительных координатах,
	// а сам сдвиг компенсируем скроллом контейнера (автоподмотка ниже).
	const originX = Math.min(0, positionX);
	const originY = Math.min(0, positionY);

	// Размер сцены — объединение вьюпорта и блока, сдвинутое в положительные
	// координаты. Пока сцена больше вьюпорта — появляются скроллбары.
	const stageWidth = viewportSize && blockSize
		? Math.max(viewportSize[0], positionX + blockSize[0]) - originX
		: 0;
	const stageHeight = viewportSize && blockSize
		? Math.max(viewportSize[1], positionY + blockSize[1]) - originY
		: 0;

	// DragBlock работает в координатах сцены; переводим обратно в логические.
	const setStagePosition = useCallback((next: TPosition) => {
		setPosition([
			next[0] + originX,
			next[1] + originY,
		]);
	}, [
		originX,
		originY,
		setPosition,
	]);

	// Автоподмотка: при выходе за левый/верхний край вьюпорт следует за
	// блоком (визуально блок движется как раньше, без срыва в центр),
	// а появившийся скроллбар позволяет докрутить до скрытой части.
	const scrollLeft = Math.max(0, -positionX);
	const scrollTop = Math.max(0, -positionY);

	useLayoutEffect(() => {
		const board = canvasBoardRef.current;
		if (!board) {
			return;
		}

		board.scrollLeft = scrollLeft;
		board.scrollTop = scrollTop;
	}, [
		scrollLeft,
		scrollTop,
	]);

	const dragBlockPosition = useMemo(() => {
		const pos: TPosition = [positionX - originX, positionY - originY];
		return pos;
	}, [
		positionX,
		originX,
		positionY,
		originY,
	]);

	return (
		<div
			className={styles['CanvasBoard']}
			ref={canvasBoardRef}
		>
			<div
				className={styles['CanvasBoard__stage']}
				style={{
					width: stageWidth,
					height: stageHeight,
				}}
			>
				<DragBlock
					position={dragBlockPosition}
					setPosition={setStagePosition}
				>
					<div ref={blockRef}>
						{children}
					</div>
				</DragBlock>
			</div>
		</div>
	);
};

export default CanvasBoard;

