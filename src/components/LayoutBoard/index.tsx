import { memo, useEffect, useRef, type ReactNode } from 'react';
import { useSetAtom } from 'jotai';

import Header from '../Header';
import Footer from '../Footer';
import useElementSize from '../../hooks/useElementSize';
import { layoutBoardSectionMainViewportAtom } from '../../store/layoutBoardSectionMainViewportAtom';

import styles from './style.module.css';

type TProps = {
	left: ReactNode;
	children: ReactNode;
	right: ReactNode;
};

const LayoutBoard = (props: TProps) => {
	const {
		left,
		children,
		right,
	} = props;

	const layoutBoardSectionMainViewport = useSetAtom(layoutBoardSectionMainViewportAtom);

	const mainRef = useRef<HTMLDivElement | null>(null);

	const viewportMain = useElementSize(mainRef);

	useEffect(() => {
		layoutBoardSectionMainViewport(viewportMain);

		return () => {
			layoutBoardSectionMainViewport(null);
		};
	}, [
		viewportMain,
		layoutBoardSectionMainViewport,
	])

	return (
		<div className={styles['LayoutBoard']}>
			<div className={styles['LayoutBoard__head']}>
				<Header />
			</div>
			<div className={styles['LayoutBoard__left']}>
				{left}
			</div>
			<div
				className={styles['LayoutBoard__main']}
				ref={mainRef}
			>
				{children}
			</div>
			<div className={styles['LayoutBoard__right']}>
				{right}
			</div>
			<div className={styles['LayoutBoard__footer']}>
				<Footer />
			</div>
		</div>
	);
};

export default memo(LayoutBoard);
