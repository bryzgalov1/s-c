import { memo } from 'react';

import ListFigures from '../ListFigures';
import ConfigFigure from '../ConfigFigure';

import styles from './style.module.css';

type TProps = {
	srcUid: string;
};

const FiguresPanel = (props: TProps) => {
	const { srcUid } = props;

	return (
		<div className={styles['FiguresPanel']}>
			<div className={styles['FiguresPanel__box-top']}>
				<ListFigures
					srcUid={srcUid}
				/>
			</div>
			<div className={styles['FiguresPanel__box-bottom']}>
				<ConfigFigure
					srcUid={srcUid}
				/>
			</div>
		</div>
	);
};

export default memo(FiguresPanel);

