import type { ReactNode } from 'react';

import styles from './style.module.css';

type TProps = {
	children: ReactNode;
};

const SidebarCard = (props: TProps) => {
	const {
		children
	} = props;

	return (
		<div className={styles['SidebarCard']}>
			{children}
		</div>
	);
};

export default SidebarCard;


