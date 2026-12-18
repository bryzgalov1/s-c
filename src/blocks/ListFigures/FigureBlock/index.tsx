import clsx from "clsx";
import { memo, useMemo } from "react";

import type { TFigure } from "../../../types";
import Button from "../../../components/Button";

import styles from './style.module.css';

type TProps = {
	figureUid: string;
	type: TFigure['type'];
	figureDataColor: string | null;
	focused: boolean;

	hasToUp: boolean;
	hasToDown: boolean;

	setFocused: () => void;
	remove: () => void;

	toDown?: () => void;
	toUp?: () => void;
};

const figureTitles: Record<TFigure['type'], string> = {
	rectangle: 'Рамка',
	arrow: 'Стрелка',
	brokenArrow: 'Ломаная стрелка',
	text: 'Текст',
	blur: 'Блюр',
};

const FigureBlock = (props: TProps) => {
	const {
		figureUid,
		figureDataColor,
		focused,

		setFocused,
		remove,

		toUp,
		toDown,

		hasToUp,
		hasToDown,
	} = props;

	const title = useMemo(() => {
		// Создаем регулярное выражение на основе ключей figureTitles
		const regex = new RegExp(Array.from(Object.keys(figureTitles)).join('|'), 'g');
		// Функция-заменитель
		const result = figureUid.replace(regex, (match) => figureTitles[match as TFigure['type']]);
		return result;
	}, [
		figureUid,
	]);

	const classNameFigureBlock = clsx({
		[styles['FigureBlock']]: true,
		[styles['FigureBlock--focused']]: focused,
	});

	return (
		<div
			className={classNameFigureBlock}
			onClick={setFocused}
		>
			<span
				className={styles['FigureBlock__swatch']}
				style={{
					background: figureDataColor !== null ? figureDataColor : undefined,
				}}
				aria-hidden="true"
			/>
			<div className={styles['FigureBlock__title']}>
				{title}
			</div>
			<div className={styles['FigureBlock__controls']}>
				{toUp !== undefined && (
					<Button
						variant="icon"
						title="Выше"
						disabled={!hasToUp}
						onClick={toUp}
					>
						<svg
							width="14"
							height="14"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							aria-hidden="true"
						>
							<path d="M12 19V5" />
							<path d="M5 12l7-7 7 7" />
						</svg>
					</Button>
				)}
				{toDown !== undefined && (
					<Button
						variant="icon"
						title="Ниже"
						disabled={!hasToDown}
						onClick={toDown}
					>
						<svg
							width="14"
							height="14"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							aria-hidden="true"
						>
							<path d="M12 5v14" />
							<path d="M19 12l-7 7-7-7" />
						</svg>
					</Button>
				)}
				<Button
					variant="icon-danger"
					title="Удалить"
					onClick={remove}
				>
					<svg
						width="14"
						height="14"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
						aria-hidden="true"
					>
						<path d="M3 6h18" />
						<path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
						<path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
						<path d="M10 11v6" />
						<path d="M14 11v6" />
					</svg>
				</Button>
			</div>
		</div>
	);
};

export default memo(FigureBlock);
