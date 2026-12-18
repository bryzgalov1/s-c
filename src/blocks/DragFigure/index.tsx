import { memo, useCallback, useMemo } from 'react';
import { useAtomValue, useSetAtom, } from 'jotai';

import { focusedFigureUidAtom } from '../../store/focusedFigureUidAtom';
import { setFigureRectAtom } from '../../store/srcs';
import useFigure from '../../hooks/useFigure';
import type { TRect } from '../../types';
import ResizeFigure, { type TResizePart } from '../ResizeFigure';

type TProps = {
	srcUid: string;
};

const DragFigure = (props: TProps) => {
	const {
		srcUid,
	} = props;

	const focusedFigureUid = useAtomValue(focusedFigureUidAtom);

	const figure = useFigure(srcUid, focusedFigureUid);

	const figureUid = figure?.uid;

	const setFigureRect = useSetAtom(setFigureRectAtom);

	const setFigureRectCallback = useCallback((rect: TRect) => {
		if (figureUid) {
			setFigureRect(srcUid, figureUid, rect);
		}
	}, [
		srcUid,
		figureUid,
		setFigureRect,
	]);

	const parts: TResizePart[] | undefined = useMemo(() => {
		if (figure) {
			if (figure.type === "arrow" || figure.type === "brokenArrow") {
				return ['rect', 'x1y1', 'x2y2'];
			}
		}
		return undefined;
	}, [
		figure,
	]);

	return (
		<>
			{figure !== null && (
				<ResizeFigure
					rect={figure.rect}
					setRect={setFigureRectCallback}
					parts={parts}
				/>
			)}
		</>
	);
};

export default memo(DragFigure);
