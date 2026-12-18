import React, { useCallback } from 'react';

import screen1 from './screen1.png';
import screen2 from './screen2.png';
import screen3 from './screen3.png';

import LayoutMain from '../../components/LayoutMain';
import useGoToPage from '../../hooks/useGoToPage';
import useBeep from '../../hooks/useBeep';
import useIsMounted from '../../hooks/useIsMounted';
import imageElementToDataURL from '../../utils/imageElementToDataURL';
import { useSetAtom } from 'jotai';
import useLoading from '../../hooks/useLoading';
import { addSrcAtom } from '../../store/srcs';

import styles from './style.module.css';

const samples = [
	{ src: screen1, label: 'Главная страница' },
	{ src: screen2, label: 'Редактор' },
	{ src: screen3, label: 'Главная — тёмная тема' },
];

const Demo = () => {
	const { err } = useBeep();
	const goToPage = useGoToPage();
	const isMounted = useIsMounted();

	const [, setLoading] = useLoading('imageElementToDataURL');

	const addSrc = useSetAtom(addSrcAtom);

	const onClick = useCallback(async (event: React.MouseEvent<HTMLImageElement, MouseEvent>) => {
		setLoading(true);
		try {
			const imageElement = event.currentTarget;
			const dataUrl = await imageElementToDataURL(imageElement);
			const width = imageElement.naturalWidth;
			const height = imageElement.naturalHeight;

			if (isMounted()) {
				const newSrcUid: string = await addSrc({
					dataUrl: dataUrl,
					width,
					height,
					figures: [],
				});

				goToPage(`/draw/${newSrcUid}`);
			}
		} catch (error) {
			err(String(error));
		}
		setLoading(false);
	}, [
		goToPage,
		isMounted,
		setLoading,
		err,
		addSrc,
	]);

	return (
		<LayoutMain>
			<div className={styles.Demo}>
				<h1 className={styles.h1}>Демо-скриншоты</h1>
				<p className={styles.lead}>
					Выберите образец — он откроется в редакторе, где его можно разметить и сохранить.
				</p>

				<div className={styles.gallery}>
					{samples.map((sample) => (
						<figure
							className={styles.sample}
							key={sample.label}
						>
							<img
								className={styles['Demo__img']}
								src={sample.src}
								alt={sample.label}
								onClick={onClick}
							/>
							<figcaption className={styles.caption}>
								{sample.label}
							</figcaption>
						</figure>
					))}
				</div>
			</div>
		</LayoutMain>
	);
};

export default Demo;
