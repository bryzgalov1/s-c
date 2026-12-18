import { Link } from "react-router-dom";

import LayoutMain from '../../components/LayoutMain';

import styles from './style.module.css';

const NoMatch = () => {
    return (
        <LayoutMain>
            <div className={styles['NoMatch']}>
                <span className={styles['NoMatch__code']}>404</span>

                <h1 className={styles['NoMatch__h1']}>Страница не найдена</h1>

                <p className={styles['NoMatch__text']}>Такой страницы нет. Перейти в <Link to="/">начало</Link>.</p>
            </div>
        </LayoutMain>
    );
};

export default NoMatch;
