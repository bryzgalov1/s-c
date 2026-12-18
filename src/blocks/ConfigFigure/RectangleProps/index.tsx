import { useId } from 'react';

import InputColor from '../../../components/form/InputColor';
import InputNumber from '../../../components/form/InputNumber';
import type { TFigureRectangle } from '../../../types';

import styles from './style.module.css';

type TProps = {
	figure: TFigureRectangle;
	updatefigure: (figure: TFigureRectangle) => void;
};

const RectangleProps = (props: TProps) => {
	const {
		figure,
		updatefigure,
	} = props;

	const idBorderWidth = `width-${useId()}`;

	return (
		<div className={styles['RectangleProps']}>
			<div className={styles['RectangleProps__row']}>
				<InputColor
					value={figure.data.borderColor}
					onChange={(borderColor) => {
						updatefigure({
							...figure,
							data: {
								...figure.data,
								borderColor,
							},
						});
					}}
				/>
			</div>
			<div className={styles['RectangleProps__row']}>
				<label
					className={styles['RectangleProps__label']}
					htmlFor={idBorderWidth}
				>
					Толщина
				</label>
				<InputNumber
					id={idBorderWidth}
					value={figure.data.borderWidth}
					min={1}
					max={50}
					onChange={(borderWidth) => {
						updatefigure({
							...figure,
							data: {
								...figure.data,
								borderWidth,
							},
						});
					}}
				/>
			</div>
		</div>
	);
};

export default RectangleProps;
