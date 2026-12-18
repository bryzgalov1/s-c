import { memo, useCallback, useEffect, useRef } from 'react';
import equal from "fast-deep-equal";
import { useSetAtom, useStore } from 'jotai';

import { getSrcFiguresAtom } from '../../store/srcs';
import { focusedFigureUidAtom } from '../../store/focusedFigureUidAtom';
import useDrawDataUrl from './useDrawDataUrl';
import drawFigures from './drawFigures';
import separateFigures from './separateFigures';
import useDrawFigures from './useDrawFigures';
import type { TFigure } from '../../types';
import { canvasGetBlobAtom } from '../../store/canvasActionsAtom';
import getCanvasElementBlob from '../../utils/getCanvasElementBlob';

import styles from './style.module.css';

type TProps = {
	srcUid: string;
	width: number;
	height: number;
	dataUrl: string;
};

const CanvasBlock = (props: TProps) => {
	const {
		srcUid,
		dataUrl,
		width,
		height,
	} = props;

	const store = useStore();

	const canvasRef = useRef<HTMLCanvasElement | null>(null);

	const getCrcx = useCallback(() => {
		if (canvasRef.current) {
			const canvasRenderingContext2D = canvasRef.current.getContext('2d');
			if (canvasRenderingContext2D) {
				return canvasRenderingContext2D;
			}
		}
	}, [
		canvasRef,
	]);

	const clearCanvas = useCallback(() => {
		const crcx = getCrcx();
		if (crcx) {
			crcx.clearRect(0, 0, width, height);
		}
	}, [
		width,
		height,
		getCrcx,
	]);

	const drawDataUrl = useDrawDataUrl(dataUrl, width, height);
	const drawFiguresBefore = useDrawFigures(width, height, srcUid);
	const drawFiguresAfter = useDrawFigures(width, height, srcUid);

	const drawLayer = useCallback((layer: HTMLCanvasElement | null) => {
		const crcx = getCrcx();
		if (crcx && layer) {
			crcx.drawImage(layer, 0, 0, width, height);
		}
	}, [
		getCrcx,
		width,
		height,
	]);

	const setCanvasGetBlob = useSetAtom(canvasGetBlobAtom);

	useEffect(() => {
		const getBlob = async () => {
			if (canvasRef.current) {
				return getCanvasElementBlob(canvasRef.current);
			}
			throw new Error('Error, get HTMLCanvasElement');
		}
		setCanvasGetBlob(() => getBlob);
		return () => {
			setCanvasGetBlob(null);
		};
	}, [
		setCanvasGetBlob,
	]);

	const drawFiguresFocusedCallback = useCallback((figures: TFigure[]) => {
		const crcx = getCrcx();
		if (crcx) {
			drawFigures(crcx, figures);
		}
	}, [
		getCrcx,
	]);

	useEffect(() => {
		const srcFiguresAtom = getSrcFiguresAtom(srcUid);

		const handleChange = async () => {
			const backgroundLayer = await drawDataUrl();

			clearCanvas();

			drawLayer(backgroundLayer);

			const focusedFigureUid = store.get(focusedFigureUidAtom);
			const figures = store.get(srcFiguresAtom);

			const [figuresBefore, figuresFocused, figuresAfter] = separateFigures(figures, focusedFigureUid);
			
			const figuresBeforeLayer = drawFiguresBefore(figuresBefore);
			drawLayer(figuresBeforeLayer);

			drawFiguresFocusedCallback(figuresFocused);

			const figuresAfterLayer = drawFiguresAfter(figuresAfter);
			drawLayer(figuresAfterLayer);
		};

		const unsub = store.sub(srcFiguresAtom, handleChange);

		handleChange();

		return () => {
			unsub();
		};
	}, [
		store,
		srcUid,
		clearCanvas,
		drawDataUrl,
		drawLayer,
		drawFiguresBefore,
		drawFiguresAfter,
		drawFiguresFocusedCallback,
	]);

	return (
		<canvas
			className={styles["Canvas"]}
			ref={canvasRef}
			width={width}
			height={height}
		/>
	);
};

export default memo(CanvasBlock, equal);
