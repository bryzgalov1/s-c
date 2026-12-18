import { useSetAtom } from "jotai";
import { memo, useCallback } from "react";

import FigureBlock from "./FigureBlock";
import { focusedFigureUidAtom } from "../../store/focusedFigureUidAtom";
import { removeFigureAtom, setFigureDownAtom, setFigureUpAtom } from "../../store/srcs";
import useFigureDataColor from "../../hooks/useFigureDataColor";
import type { TFigure } from "../../types";

type TFigureBlockWrapProps = {
	srcUid: string;
	figureUid: string;
	type: TFigure['type'];

	focused: boolean;

	hasToUp?: boolean;
	hasToDown?: boolean;
};

const FigureBlockWrap = (props: TFigureBlockWrapProps) => {
	const {
		srcUid,
		figureUid,
		type,

		focused,
		hasToUp = false,
		hasToDown = false,
	} = props;

	const figureDataColor = useFigureDataColor(srcUid, figureUid);

	const setFocusedFigureUid = useSetAtom(focusedFigureUidAtom);
	const removeFigure = useSetAtom(removeFigureAtom);

	const setFigureUp = useSetAtom(setFigureUpAtom);
	const setFigureDown = useSetAtom(setFigureDownAtom);

	const toUp = useCallback(() => {
		setFigureUp(srcUid, figureUid);
	}, [
		srcUid,
		figureUid,
		setFigureUp,
	]);

	const toDown = useCallback(() => {
		setFigureDown(srcUid, figureUid);
	}, [
		srcUid,
		figureUid,
		setFigureDown,
	]);

	const setFocused = useCallback(() => {
		setFocusedFigureUid(figureUid);
	}, [
		setFocusedFigureUid,
		figureUid,
	]);

	const removeFigureCallback = useCallback(() => {
		removeFigure(srcUid, figureUid);
	}, [
		removeFigure,
		srcUid,
		figureUid,
	]);

	return (
		<FigureBlock
			figureUid={figureUid}
			type={type}

			figureDataColor={figureDataColor}
			focused={focused}

			hasToUp={hasToUp}
			hasToDown={hasToDown}

			setFocused={setFocused}
			remove={removeFigureCallback}

			toUp={type !== 'blur' ? toUp : undefined}
			toDown={type !== 'blur' ? toDown : undefined}
		/>
	);
};

export default memo(FigureBlockWrap);
