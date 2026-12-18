import { CSSPropertyColorList, type TCSSPropertyColor } from '../../../types';
import InputColorItem from './InputColorItem';

import styles from './style.module.css';

type TProps = {
	id?: string;
	value: TCSSPropertyColor;
	onChange: (color: TCSSPropertyColor) => void;
};

const InputColor = (props: TProps) => {
	const {
		id = '',
		value,
		onChange,
	} = props;

	return (
		<div className={styles.InputColor}>
			{CSSPropertyColorList.map((color, index) => {
				const selected = color === value;
				return (
					<div
						key={index}
						className={styles.InputColor__item}
						id={id}
					>
						<InputColorItem
							selected={selected}
							color={color}
							onClick={onChange}
						/>
					</div>
				);
			})}
		</div>
	);
};

export default InputColor;
