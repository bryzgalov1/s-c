import styles from './style.module.css';

const Footer = () => {
    return (
        <div className={styles.footer}>
            <div className={styles.copy}>©&nbsp;
                <a
                    className={styles.link}
                    href="https://bryzgalov1.github.io"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    bryzgalov1.github.io
                </a>
            </div>
        </div>
    );
};

export default Footer;
