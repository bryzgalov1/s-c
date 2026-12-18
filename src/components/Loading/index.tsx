import loading from "./loading.svg";

import styles from './style.module.css';

type TSize = 'big' | 'medium' | 'small' | 'very-small';

type TProps = {
	size?: TSize;
};

const Loading = (props: TProps) => {
	const {
		size = 'big',
	} = props;

	const classNameSpinner = `${styles.Loading__spinner} ${styles[`Loading__spinner--${size}`]}`;

	return (
		<div className={styles.Loading}>
			<img
				className={classNameSpinner}
				src={loading}
				alt=""
			/>
		</div>
	);
};

export default Loading;
