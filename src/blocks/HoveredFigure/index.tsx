import { useAtomValue, useSetAtom, useStore } from "jotai";
import { memo, useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

import { getSrcFiguresAtom } from "../../store/srcs";
import type { TFigure } from "../../types";
import HoveredBlock from "../../components/HoveredBlock";
import { focusedFigureUidAtom } from "../../store/focusedFigureUidAtom";
import { dragFigureAtom } from "../../store/dragFigureAtom";

import styles from './style.module.css';
import getNormRect from "../../utils/getNormRect";

type TProps = {
	srcUid: string;
};

const HoveredFigure = (props: TProps) => {
	const { srcUid } = props;

	const dragFigure = useAtomValue(dragFigureAtom);

	const setFocusedFigureUid = useSetAtom(focusedFigureUidAtom)

	const store = useStore();

	const [hoveredFigure, setHoveredFigure] = useState<TFigure | null>(null);

	const figuresRef = useRef<TFigure[]>([]);

	// Hit-test по координатам сцены: контейнер (inset: 0) лежит в той же
	// системе координат, что и rect фигур. Идём с конца — верхняя фигура
	// последняя в массиве (z-order = порядок в figures).
	const getFigureAt = useCallback((x: number, y: number): TFigure | null => {
		const figures = figuresRef.current;

		for (let i = figures.length - 1; i >= 0; i--) {
			const figure = figures[i];
			const rect = getNormRect(figure.rect);
			if (
				x >= Math.min(rect.x1, rect.x2) &&
				x <= Math.max(rect.x1, rect.x2) &&
				y >= Math.min(rect.y1, rect.y2) &&
				y <= Math.max(rect.y1, rect.y2)
			) {
				return figure;
			}
		}
		return null;
	}, []);

	const handlePointerMove = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
		const bounds = event.currentTarget.getBoundingClientRect();
		const x = event.clientX - bounds.left;
		const y = event.clientY - bounds.top;

		const figureAtXY = getFigureAt(x, y);
		setHoveredFigure(figureAtXY);
	}, [
		getFigureAt,
		setHoveredFigure,
	]);

	const handlePointerLeave = useCallback(() => {
		setHoveredFigure(null);
	}, [
		setHoveredFigure,
	]);

	const handleSetFocused = useCallback(() => {
		if (hoveredFigure) {
			setFocusedFigureUid(hoveredFigure.uid);
		}
	}, [
		hoveredFigure,
		setFocusedFigureUid,
	]);

	useEffect(() => {
		const srcFiguresAtom = getSrcFiguresAtom(srcUid);

		const handleChange = async () => {
			const figures = store.get(srcFiguresAtom);
			figuresRef.current = figures;
		};

		const unsub = store.sub(srcFiguresAtom, handleChange);

		handleChange();

		return () => {
			unsub();
		};
	}, [
		store,
		srcUid,
	]);

	if (dragFigure) {
		return null;
	}

	return (
		<div
			className={styles['HoveredFigure']}
			onPointerMove={handlePointerMove}
			onPointerLeave={handlePointerLeave}
			onPointerDown={() => {
				setFocusedFigureUid('');
			}}
		>
			{hoveredFigure !== null && (
				<HoveredBlock
					figure={hoveredFigure}
					onClick={handleSetFocused}
				/>
			)}
		</div>
	);
};

export default memo(HoveredFigure);
