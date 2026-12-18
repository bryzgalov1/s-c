import clsx from 'clsx';

import styles from './styles.module.css';

type TProps = {
	drag?: boolean;
	visible: boolean
	focused: boolean
};

const Pointer = (props: TProps) => {
	const {
		drag,
		visible,
		focused,
	} = props;

	const className = clsx({
		[styles['Pointer']]: true,
		[styles['Pointer--drag']]: drag,
		[styles['Pointer--visible']]: visible,
		[styles['Pointer--focused']]: focused,
	});

	return (
		<div className={className} />
	);
};

export default Pointer;
