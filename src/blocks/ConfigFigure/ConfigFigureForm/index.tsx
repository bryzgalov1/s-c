import { useSetAtom } from "jotai";
import { memo, useCallback } from "react";

import type { TFigure, TRect } from "../../../types";
import ArrowProps from "../ArrowProps";
import BrokenArrowProps from "../BrokenArrowProps";
import RectProps from "../RectProps";
import TextProps from "../TextProps";
import RectangleProps from "../RectangleProps";
import { setFigureAtom, setFigureRectAtom } from "../../../store/srcs";
import useFigure from "../../../hooks/useFigure";

import styles from './style.module.css';

type TProps = {
	srcUid: string;
	figureUid: string;
};

const ConfigFigureForm = (props: TProps) => {
	const {
		srcUid,
		figureUid,
	} = props;

	const figure = useFigure(srcUid, figureUid);

	const setFigureRect = useSetAtom(setFigureRectAtom);
	const setFigure = useSetAtom(setFigureAtom);

	const updateRect = useCallback((rect: TRect) => {
		setFigureRect(srcUid, figureUid, rect);
	}, [
		srcUid,
		figureUid,
		setFigureRect,
	]);

	const updatefigure = useCallback((data: TFigure) => {
		setFigure(srcUid, {
			...data,
		});
	}, [
		srcUid,
		setFigure,
	]);

	if (figure === null) {
		return null;
	}

	return (
		<div className={styles.ConfigFigureForm}>
			<RectProps
				rect={figure.rect}
				updateRect={updateRect}
			/>

			<div className={styles['ConfigFigureForm__hr']} />

			{'rectangle' === figure.type && (
				<RectangleProps
					figure={figure}
					updatefigure={updatefigure}
				/>
			)}
			{'arrow' === figure.type && (
				<ArrowProps
					figure={figure}
					updatefigure={updatefigure}
				/>
			)}
			{'brokenArrow' === figure.type && (
				<BrokenArrowProps
					figure={figure}
					updatefigure={updatefigure}
				/>
			)}
			{'text' === figure.type && (
				<TextProps
					figure={figure}
					updatefigure={updatefigure}
				/>
			)}
		</div>
	);
};

export default memo(ConfigFigureForm);
