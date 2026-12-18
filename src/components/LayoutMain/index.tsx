import { type ReactNode } from 'react';

import Header from '../Header';
import Footer from '../Footer';

import styles from './style.module.css';

type TProps = {
	children?: ReactNode;
};

const LayoutMain = (props: TProps) => {
	const {
		children,
	} = props;
	return (
		<div className={styles['LayoutMain']}>
			<div className={styles['LayoutMain__sheet']}>
				<div className={styles['LayoutMain__header']}>
					<Header />
				</div>
				<div className={styles['LayoutMain__main']}>{children}</div>
				<div className={styles['LayoutMain__footer']}>
					<Footer />
				</div>
			</div>
		</div>
	);
};

export default LayoutMain;
