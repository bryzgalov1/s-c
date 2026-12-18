import { useAtomValue, useSetAtom } from 'jotai';
import { memo, useCallback } from 'react';

import Button from '../../components/Button';
import type { TFigurePost } from '../../types';
import { defaultsAtom, setDefaultColorAtom, setDefaultWidthAtom } from '../../store/defaultsAtom';
import useGoToPage from '../../hooks/useGoToPage';
import getFileName from '../../utils/getFileName';
import useBeep from '../../hooks/useBeep';
import download from '../../utils/download';
import { DefaultFontSize } from '../../types';
import { canvasGetBlobAtom } from '../../store/canvasActionsAtom';
import copyImagePngToClipboard from '../../utils/copyImagePngToClipboard';
import useLoading from '../../hooks/useLoading';
import SidebarCard from '../../components/SidebarCard';
import { focusedFigureUidAtom } from '../../store/focusedFigureUidAtom';
import { addFigureAtom } from '../../store/srcs';
import { layoutBoardSectionMainViewportAtom } from '../../store/layoutBoardSectionMainViewportAtom';
import useSrcData from '../../hooks/useSrcData';
import getNewRect from './getNewRect';
import DefaultProps from './DefaultProps';

import styles from './style.module.css';

type TProps = {
	srcUid: string;
};

const DrawSidebar = (props: TProps) => {
	const { srcUid } = props;

	const srcData = useSrcData(srcUid);

	const goToPage = useGoToPage();

	const layoutBoardSectionMainViewport = useAtomValue(layoutBoardSectionMainViewportAtom);

	const addFigure = useSetAtom(addFigureAtom);
	const setFocusedFigureUid = useSetAtom(focusedFigureUidAtom);
	const beep = useBeep();

	const defaults = useAtomValue(defaultsAtom);
	const setDefaultColor = useSetAtom(setDefaultColorAtom);
	const setDefaultWidth = useSetAtom(setDefaultWidthAtom);

	const canvasGetBlob = useAtomValue(canvasGetBlobAtom);

	const [, setLoadingSaveImage] = useLoading('saveImage');

	const addFigureCallback = useCallback((data: Omit<TFigurePost, 'rect'>) => {
		if (layoutBoardSectionMainViewport && srcData) {
			const rect = getNewRect(layoutBoardSectionMainViewport, [srcData.width, srcData.height]);

			const figure: TFigurePost = {
				...data,
				rect,
			};
			const uid = addFigure(srcUid, figure);
			if (uid !== null) {
				setFocusedFigureUid(uid);
			}
		}
	}, [
		srcUid,
		addFigure,
		setFocusedFigureUid,
		layoutBoardSectionMainViewport,
		srcData,
	]);

	const srcWidth = srcData ? srcData.width : 0;
	const srcHeight = srcData ? srcData.height : 0;

	return (
		<SidebarCard>
			<div className={styles['DrawSidebar']}>
				<div className={styles['DrawSidebar__sheet']}>
					<span className={styles['DrawSidebar__sheetLabel']}>холст</span>
					<span className={styles['DrawSidebar__sheetSize']}>
						{srcWidth} × {srcHeight}
					</span>
				</div>

				<div className={styles['DrawSidebar__sep']} />

				<span className={styles['DrawSidebar__section']}>экспорт</span>
				<Button
					text="Копировать в буфер обмена"
					onClick={async () => {
						if (canvasGetBlob) {
							setLoadingSaveImage(true);
							try {
								const data = await canvasGetBlob();
								await copyImagePngToClipboard(data);
								beep.info('Картинка скопирована');
							} catch {
								beep.err('Не удалось скопировать картинку');
							}
							setLoadingSaveImage(false);
						}
					}}
				/>
				<Button
					text="Сохранить PNG"
					onClick={async () => {
						if (canvasGetBlob) {
							setLoadingSaveImage(true);
							try {
								const data = await canvasGetBlob();
								const fileName = getFileName(srcUid, 'png');
								await download(data, fileName);
							} catch {
								beep.err('Не удалось сохранить картинку как файл');
							}
							setLoadingSaveImage(false);
						}
					}}
				/>
				<Button
					text="Кадрировать"
					variant="secondary"
					onClick={() => {
						goToPage(`/crop/${srcUid}`);
					}}
				/>

				<div className={styles['DrawSidebar__sep']} />

				<span className={styles['DrawSidebar__section']}>фигуры</span>
				<Button
					text="Добавить рамку"
					onClick={() => {
						addFigureCallback({
							type: 'rectangle',
							data: {
								borderWidth: defaults.width,
								borderColor: defaults.color,
							},
						});
					}}
				/>
				<Button
					text="Добавить блюр"
					onClick={() => {
						addFigureCallback({
							type: 'blur',
							data: {},
						});
					}}
				/>
				<Button
					text="Добавить стрелку"
					onClick={() => {
						addFigureCallback({
							type: 'arrow',
							data: {
								color: defaults.color,
								width: defaults.width,
							},
						});
					}}
				/>
				<Button
					text="Добавить ломаную стрелку"
					onClick={() => {
						addFigureCallback({
							type: 'brokenArrow',
							data: {
								color: defaults.color,
								width: defaults.width,
							},
						});
					}}
				/>
				<Button
					text="Добавить текст"
					onClick={() => {
						addFigureCallback({
							type: 'text',
							data: {
								color: defaults.color,
								fontSize: DefaultFontSize,
								text: 'Lorem ipsum',
							},
						});
					}}
				/>

				<div className={styles['DrawSidebar__sep']} />

				<span className={styles['DrawSidebar__section']}>по умолчанию</span>

				<DefaultProps
					defaultColor={defaults.color}
					setDefaultColor={setDefaultColor}

					defaultWidth={defaults.width}
					setDefaultWidth={setDefaultWidth}
				/>
			</div>
		</SidebarCard>
	);
};

export default memo(DrawSidebar);
