
import { NavLink as Link } from 'react-router-dom';

import styles from './style.module.css';

type TProps = {
    text: string;
    to: string;
};

const NavLink = (props: TProps) => {
    const {
        text,
        to,
    } = props;

    return (
        <Link
            to={to}
            className={(props) => {
                const { isActive } = props;
                if (isActive) {
                    return `${styles.NavLink} ${styles.NavLink__active}`;
                }
                return `${styles.NavLink}`;
            }}
        >
            {text}
        </Link>
    );
};

export default NavLink;
