import styles from './style.module.css';

const Footer = () => {
    return (
        <div className={styles.footer}>
            <div className={styles.copy}>©&nbsp;
                <a
                    className={styles.link}
                    href="https://github.com/bryzgalov1/s-c"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    github.com/bryzgalov1/s-c
                </a>
            </div>
        </div>
    );
};

export default Footer;
