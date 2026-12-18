import { useSetAtom } from "jotai";

import NavLink from "./NavLink";
import useGoToPage from "../../hooks/useGoToPage";
import ThemeToggle from "../ThemeToggle";
import { removeSrcAtom } from "../../store/srcs";
import useSrcsUid from "../../hooks/useSrcsUid";

import styles from './style.module.css';

const Header = () => {
	const srcsUid = useSrcsUid();

	const removeSrcArr = useSetAtom(removeSrcAtom);

	const goToPage = useGoToPage();

	return (
		<div className={styles.Header}>
			<NavLink
				to="/"
				text="Главная"
			/>
			<NavLink
				to="/demo"
				text="Демо"
			/>
			{srcsUid.map((srcUid) => {
				return (
					<div
						className={styles.HeaderLink}
						key={srcUid}
					>
						<NavLink
							to={`/draw/${srcUid}`}
							text={`Чертёж ${srcUid}`}
						/>
						<button
							type="button"
							className={styles.HeaderLinkDel}
							title={`Удалить чертёж ${srcUid}`}
							aria-label={`Удалить чертёж ${srcUid}`}
							onClick={() => {
								removeSrcArr(srcUid);
								goToPage('/');
							}}
						>
							<svg
								className={styles.HeaderLinkDelIcon}
								viewBox="0 0 16 16"
								width="16"
								height="16"
								aria-hidden="true"
								focusable="false"
							>
								<path
									d="M2.72 2.72a.75.75 0 0 1 1.06 0L8 6.94l4.22-4.22a.75.75 0 1 1 1.06 1.06L9.06 8l4.22 4.22a.75.75 0 1 1-1.06 1.06L8 9.06l-4.22 4.22a.75.75 0 0 1-1.06-1.06L6.94 8 2.72 3.78a.75.75 0 0 1 0-1.06Z"
									fill="currentColor"
								/>
							</svg>
						</button>
					</div>
				);
			})}
			<div className={styles.HeaderTheme}>
				<ThemeToggle />
			</div>
		</div>
	);
};

export default Header;
