import { useId } from 'react';

import InputColor from '../../../components/form/InputColor';
import InputNumber from '../../../components/form/InputNumber';
import InputTextArea from '../../../components/form/InputTextArea';
import type { TFigureText } from '../../../types';

import styles from './style.module.css';

type TProps = {
	figure: TFigureText;
	updatefigure: (figure: TFigureText) => void;
};

const TextProps = (props: TProps) => {
	const {
		figure,
		updatefigure,
	} = props;

	const idFontSize = `fontSize-${useId()}`;

	return (
		<div className={styles['TextProps']}>
			<div className={styles['TextProps__row']}>
				<InputTextArea
					value={figure.data.text}
					onChange={(text) => {
						updatefigure({
							...figure,
							data: {
								...figure.data,
								text,
							},
						});
					}}
				/>
			</div>
			<div className={styles['TextProps__row']}>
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
			<div className={styles['TextProps__row']}>
				<label
					className={styles['TextProps__label']}
					htmlFor={idFontSize}
				>
					Размер
				</label>
				<InputNumber
					id={idFontSize}
					value={figure.data.fontSize}
					min={14}
					max={50}
					onChange={(fontSize) => {
						updatefigure({
							...figure,
							data: {
								...figure.data,
								fontSize,
							},
						});
					}}
				/>
			</div>
		</div>
	);
};

export default TextProps;
