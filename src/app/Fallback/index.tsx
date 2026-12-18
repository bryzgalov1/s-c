import { Link } from 'react-router-dom';

import LayoutMain from '../../components/LayoutMain';
import Button from '../../components/Button';

import styles from './style.module.css';

const Fallback = () => {
	const reload = () => {
		window.location.reload();
	};

	return (
		<LayoutMain>
			<div className={styles.Fallback}>
				<h1 className={styles.Fallback__title}>Произошла ошибка</h1>
				<p className={styles.Fallback__text}>
					Приложение столкнулось с непредвиденной ошибкой.
					Вы можете вернуться на главную страницу или перезагрузить приложение.
				</p>
				<div className={styles.Fallback__actions}>
					<Link
						className={styles.Fallback__link}
						to="/"
					>
						На главную
					</Link>
					<Button
						text="Перезагрузить"
						onClick={reload}
					/>
				</div>
			</div>
		</LayoutMain>
	);
};

export default Fallback;
