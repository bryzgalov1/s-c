import { useCallback } from 'react';
import { useSetAtom } from 'jotai';

import screenCapture from '../../utils/screenCapture';
import LayoutMain from '../../components/LayoutMain';
import useGoToPage from '../../hooks/useGoToPage';
import useBeep from '../../hooks/useBeep';
import Button from '../../components/Button';
import useLoading from '../../hooks/useLoading';
import { addSrcAtom } from '../../store/srcs';

import hero from './hero.png';
import styles from './style.module.css';

const Home = () => {
	const { err } = useBeep();

	const goToPage = useGoToPage();

	const [, setLoading] = useLoading('captureSpin');

	const addSrc = useSetAtom(addSrcAtom);

	const startCapture = useCallback(async () => {
		setLoading(true);
		try {
			const data = await screenCapture();
			const newSrcUid = await addSrc({
				dataUrl: data.dataUrl,
				width: data.width,
				height: data.height,
				figures: [],
			});

			goToPage(`/draw/${newSrcUid}`);
		} catch (error) {
			err(String(error));
		}
		setLoading(false);
	}, [
		setLoading,
		goToPage,
		err,
		addSrc,
	]);

	return (
		<LayoutMain>
			<div className={styles.root}>
				<div className={styles.hero}>
					<div className={styles.heroCopy}>
						<h1 className={styles.h1}>screen capture</h1>

						<p className={styles.lead}>
							Скриншот с рамкой, стрелкой и подписью — из браузера сразу в буфер обмена или в файл.
						</p>

						<div className={styles.ops}>
							<div className={styles.op}>
								<h2 className={styles.opTitle}>Из буфера обмена</h2>
								<p className={styles.opText}>
									Скопируйте экран в буфер обмена — Print Screen, затем вставьте снимок сюда — Ctrl+V.
								</p>
							</div>
							<div className={styles.op}>
								<h2 className={styles.opTitle}>Прямо из браузера</h2>
								<p className={styles.opText}>
									Браузер захватит экран или окно — без дополнительных программ.
								</p>
								<Button
									text="Захват экрана"
									onClick={startCapture}
								/>
							</div>
						</div>
					</div>
					<img
						className={styles.demo}
						src={hero}
						width="1028"
						height="670"
						alt="Пример размеченного скриншота в редакторе"
					/>
				</div>

				<ul className={styles.features}>
					<li>Рамки, стрелки и текст поверх снимка</li>
					<li>Кадрирование лишнего</li>
					<li>Экспорт в буфер обмена или PNG-файл</li>
					<li>Без серверов — снимок не покидает браузер</li>
				</ul>
			</div>
		</LayoutMain>
	);
};

export default Home;
