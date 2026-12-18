import InputColor from '../../../components/form/InputColor';
import InputNumber from '../../../components/form/InputNumber';
import type { TCSSPropertyColor, TCSSPropertyNumber } from '../../../types';

import styles from './style.module.css';

type TProps = {
	defaultColor: TCSSPropertyColor;
	setDefaultColor: (color: TCSSPropertyColor) => void;

	defaultWidth: TCSSPropertyNumber;
	setDefaultWidth: (width: TCSSPropertyNumber) => void;
};

const DefaultProps = (props: TProps) => {
	const {
		defaultColor,
		setDefaultColor,

		defaultWidth,
		setDefaultWidth,
	} = props;

	return (
		<div className={styles['DefaultProps']}>
			<div className={styles['DefaultProps__row']}>
				<InputColor
					value={defaultColor}
					onChange={setDefaultColor}
				/>
			</div>
			<div className={styles['DefaultProps__row']}>
				<label
					className={styles['DefaultProps__label']}
					htmlFor="defaultWidth"
				>
					Толщина
				</label>
				<InputNumber
					id="defaultWidth"
					value={defaultWidth}
					min={1}
					max={50}
					onChange={setDefaultWidth}
				/>
			</div>
		</div>
	);
};

export default DefaultProps;
