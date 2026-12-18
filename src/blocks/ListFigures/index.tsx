import { useAtomValue } from "jotai";
import { memo, useMemo } from "react";
import clsx from "clsx";

import SidebarCard from "../../components/SidebarCard";
import { focusedFigureUidAtom } from "../../store/focusedFigureUidAtom";
import useFiguresData from "../../hooks/useFiguresData";
import FigureBlockWrap from "./FigureBlockWrap";

import styles from './style.module.css';

type TProps = {
	srcUid: string;
};

const ListFigures = (props: TProps) => {
	const {
		srcUid,
	} = props;

	const figuresData = useFiguresData(srcUid)

	const focusedFigureUid = useAtomValue(focusedFigureUidAtom)

	const figuresAny = useMemo(() => {
		return figuresData.any.toReversed();
	}, [
		figuresData,
	]);

	const figuresBlur = useMemo(() => {
		return figuresData.blur.toReversed();
	}, [
		figuresData,
	]);

	const figuresAnyLength = figuresAny.length;
	const figuresBlurLength = figuresBlur.length;

	if (figuresAnyLength === 0 && figuresBlurLength === 0) {
		return null;
	}

	return (
		<SidebarCard>
			<div className={styles['ListFigures']}>
				{figuresAny.map((figureData, index) => {
					const figureUid = figureData.uid;
					const figureType = figureData.type;
					const focused = focusedFigureUid === figureUid;

					const hasToUp = index > 0;
					const hasToDown = index < figuresAnyLength - 1;

					const className = clsx({
						[styles['ListFigures__row']]: true,
						[styles['ListFigures__row--focused']]: focused,
					});

					return (
						<div
							className={className}
							key={figureUid}
						>
							<FigureBlockWrap
								srcUid={srcUid}
								figureUid={figureUid}
								type={figureType}

								focused={focused}

								hasToUp={hasToUp}
								hasToDown={hasToDown}
							/>
						</div>
					);
				})}

				{figuresBlur.map((figureData) => {
					const figureUid = figureData.uid;
					const figureType = figureData.type;
					const focused = focusedFigureUid === figureUid;

					const className = clsx({
						[styles['ListFigures__row']]: true,
						[styles['ListFigures__row--focused']]: focused,
					});
					return (
						<div
							className={className}
							key={figureUid}
						>
							<FigureBlockWrap
								srcUid={srcUid}
								figureUid={figureUid}
								focused={focused}
								type={figureType}
							/>
						</div>
					);
				})}
			</div>
		</SidebarCard>
	);
};

export default memo(ListFigures);
