import { memo, useId } from 'react';

import InputNumber from '../../../components/form/InputNumber';
import { type TRect } from '../../../types';

import styles from './style.module.css';

type TProps = {
	rect: TRect;
	updateRect: (rect: TRect) => void;
};

const RectProps = (props: TProps) => {
	const {
		rect,
		updateRect,
	} = props;

	const { x1, x2, y1, y2 } = rect;

	const left = x1;
	const top = y1;
	const width = x2 - x1;
	const height = y2 - y1;

	const idLeft = `left-${useId()}`;
	const idTop = `top-${useId()}`;
	const idWidth = `width-${useId()}`;
	const idHeight = `height-${useId()}`;

	return (
		<div className={styles.RectProps}>
			<div className={styles['RectProps__row']}>
				<label className={styles['RectProps__label']} htmlFor={idLeft}>X</label>
				<InputNumber
					id={idLeft}
					value={left}
					onChange={(newLeft) => {
						updateRect({
							...rect,
							x1: newLeft,
							x2: rect.x2 + newLeft - left,
						});
					}}
				/>
			</div>
			<div className={styles['RectProps__row']}>
				<label className={styles['RectProps__label']} htmlFor={idTop}>Y</label>
				<InputNumber
					id={idTop}
					value={top}
					onChange={(newTop) => {
						updateRect({
							...rect,
							y1: newTop,
							y2: rect.y2 + newTop - top,
						});
					}}
				/>
			</div>
			<div className={styles['RectProps__row']}>
				<label className={styles['RectProps__label']} htmlFor={idWidth}>Ширина</label>
				<InputNumber
					id={idWidth}
					value={width}
					onChange={(newWidth) => {
						updateRect({
							...rect,
							x2: rect.x1 + newWidth,
						});
					}}
				/>
			</div>
			<div className={styles['RectProps__row']}>
				<label className={styles['RectProps__label']} htmlFor={idHeight}>Высота</label>
				<InputNumber
					id={idHeight}
					value={height}
					onChange={(newHeight) => {
						updateRect({
							...rect,
							y2: rect.y1 + newHeight,
						});
					}}
				/>
			</div>
		</div>
	);
};

export default memo(RectProps);
