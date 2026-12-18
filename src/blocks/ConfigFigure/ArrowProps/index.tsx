import { useId } from 'react';

import InputColor from '../../../components/form/InputColor';
import InputNumber from '../../../components/form/InputNumber';
import type { TFigureArrow } from '../../../types';

import styles from './style.module.css';

type TProps = {
	figure: TFigureArrow;
	updatefigure: (figure: TFigureArrow) => void;
};

const ArrowProps = (props: TProps) => {
	const {
		figure,
		updatefigure,
	} = props;

	const idWidth = `width-${useId()}`;

	return (
		<div className={styles['ArrowProps']}>
			<div className={styles['ArrowProps__row']}>
				<InputColor
					value={figure.data.color}
					onChange={(color) => {
						updatefigure({
							...figure,
							data: {
								...figure.data,
								color,
							},
						});
					}}
				/>
			</div>
			<div className={styles['ArrowProps__row']}>
				<label
					className={styles['ArrowProps__label']}
					htmlFor={idWidth}
				>
					Толщина
				</label>
				<InputNumber
					id={idWidth}
					value={figure.data.width}
					min={1}
					max={50}
					onChange={(width) => {
						updatefigure({
							...figure,
							data: {
								...figure.data,
								width,
							},
						});
					}}
				/>
			</div>
		</div>
	);
};

export default ArrowProps;
