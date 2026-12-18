import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import clsx from 'clsx';

import useGetPointerPosition from '../../hooks/useGetPointerPosition';
import useTick from '../../hooks/useTick';
import type { TPosition } from '../../types';
import getOffset from './getOffset';

import styles from './style.module.css';

type TProps = {
	position: TPosition;
	setPosition: (position: TPosition) => void;
	children?: React.ReactNode;

	setDrag?: (bool: boolean) => void;
	zIndex?: number | 'auto';
};

const DragBlock = (props: TProps) => {
	const {
		position,
		setPosition,
		children,
		setDrag = () => { },
		zIndex = 1,
	} = props;

	const positionRef = useRef(position);
	useLayoutEffect(() => {
		positionRef.current = position;
	}, [
		position,
	]);

	const setDragRef = useRef(setDrag);
	useLayoutEffect(() => {
		setDragRef.current = setDrag;
	}, [
		setDrag,
	]);

	const setPositionRef = useRef(setPosition);
	useLayoutEffect(() => {
		setPositionRef.current = setPosition;
	}, [
		setPosition,
	]);

	const { getPointerPosition, getPointerStatus } = useGetPointerPosition();

	// dragRef — синхронный флаг для updateCallback (без ожидания ре-рендера);
	// isDragging — state, который управляет жизнью rAF-цикла в useTick:
	// цикл запускается на pointerdown и останавливается на pointerup.
	const dragRef = useRef(false);
	const [isDragging, setIsDragging] = useState(false);
	const lastPointerPositionRef = useRef(getPointerPosition());

	const startCallback = useCallback(() => {
		lastPointerPositionRef.current = getPointerPosition();
		dragRef.current = true;
		setIsDragging(true);
		setDragRef.current(true);
	}, [
		getPointerPosition,
	]);

	const stopCallback = useCallback(() => {
		dragRef.current = false;
		setIsDragging(false);
		setDragRef.current(false);
	}, []);

	const updateCallback = useCallback(() => {
		if (!dragRef.current) {
			return;
		}
		const pointerStatus = getPointerStatus();
		if (pointerStatus !== 'DOWN') {
			stopCallback();
			return;
		}

		const pointerPosition = getPointerPosition();
		const [offsetX, offsetY] = getOffset(lastPointerPositionRef.current, pointerPosition);

		lastPointerPositionRef.current = pointerPosition;

		if (offsetX !== 0 || offsetY !== 0) {
			const [positionX, positionY] = positionRef.current;

			const newPosition: TPosition = [
				positionX + offsetX,
				positionY + offsetY,
			];
			setPositionRef.current(newPosition);
		}
	}, [
		getPointerPosition,
		getPointerStatus,
		stopCallback,
	]);

	useTick(updateCallback, isDragging);

	const style: React.CSSProperties = {
		transform: `translate(${position[0]}px, ${position[1]}px)`,
		zIndex,
	};

	const className = clsx(styles['DragBlock'], {
		[styles['DragBlock--dragging']]: isDragging,
	});

	return (
		<div
			className={className}
			style={style}
			onPointerDown={(event) => {
				event.stopPropagation();
				startCallback();
			}}
		>
			{children}
		</div>
	);
};

export default DragBlock;
