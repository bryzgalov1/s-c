import { memo, useMemo } from "react";

import type { TFigure } from "../../types";
import getNormRect from "../../utils/getNormRect";

import styles from './style.module.css';

type TProps = {
	figure: TFigure;
	onClick: () => void;
};

const HoveredBlock = (props: TProps) => {
	const { figure, onClick } = props;

	const style: React.CSSProperties | undefined = useMemo(() => {
		const { x1, y1, x2, y2 } = getNormRect(figure.rect);

		const width = x2 - x1;
		const height = y2 - y1;

		const css: React.CSSProperties = {
			width: `${width}px`,
			height: `${height}px`,
			left: `${x1}px`,
			top: `${y1}px`,
		};
		return css;
	}, [
		figure,
	]);

	return (
		<div
			className={styles['HoveredBlock']}
			style={style}
			onClick={(event) => {
				event.preventDefault();
				event.stopPropagation();
				onClick();
			}}
			onPointerDown={(event) => {
				event.stopPropagation();
			}}
		/>
	);
};

export default memo(HoveredBlock);

