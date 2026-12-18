import type { TRect } from '../../../types';
import getNormRect from '../../../utils/getNormRect';

import styles from './style.module.css';

type TProps = {
	cropRect: TRect;
};

const Curtain = (props: TProps) => {
	const { cropRect } = props;

	const {
		x1,
		x2,
		y1,
		y2,
	} = getNormRect(cropRect);

	const style: React.CSSProperties = {
		left: x1,
		top: y1,
		width: x2 - x1,
		height: y2 - y1,
	};

	return (
		<div
			className={styles.Curtain}
			style={style}
		/>
	);
};

export default Curtain;
