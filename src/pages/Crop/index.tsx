import { useAtomValue, useSetAtom } from 'jotai';
import { useCallback, useState } from 'react';
import { useParams } from 'react-router-dom';

import LayoutBoard from '../../components/LayoutBoard';
import cropImg from '../../utils/cropImg';
import Curtain from './Curtain';
import Button from '../../components/Button';
import useGoToPage from '../../hooks/useGoToPage';
import useBeep from '../../hooks/useBeep';
import type { TRect } from '../../types';
import getCropNormRect from '../../utils/getCropNormRect';
import { canvasGetBlobAtom } from '../../store/canvasActionsAtom';
import CanvasBoard from '../../blocks/CanvasBoard';
import ResizeFigure from '../../blocks/ResizeFigure';
import SidebarCard from '../../components/SidebarCard';
import { setSrcAndEmptyFiguresAtom } from '../../store/srcs';
import CanvasWrap from '../../components/CanvasWrap';
import { layoutBoardSectionMainViewportAtom } from '../../store/layoutBoardSectionMainViewportAtom';
import useSrcData from '../../hooks/useSrcData';
import getInitCropRect from './getNewCropRect';


import styles from './style.module.css';

const Crop = () => {
	const params = useParams();

	const srcUid = params.srcUid!;

	const { err } = useBeep();

	const srcData = useSrcData(srcUid);

	const viewport = useAtomValue(layoutBoardSectionMainViewportAtom);

	const goToPage = useGoToPage();

	const returnToDraw = useCallback(() => {
		goToPage(`/draw/${srcUid}`);
	}, [
		goToPage,
		srcUid,
	]);

	const setSrcAndEmptyFigures = useSetAtom(setSrcAndEmptyFiguresAtom);

	const [cropRect, setCropRect] = useState<TRect | null>(null);

	// Рамка кадрирования — состояние, производное от данных и вьюпорта: инициализируем её
	// в рендере под условием (паттерн «храним предыдущее значение», см. react.dev), без эффекта.
	const [prevRectSource, setPrevRectSource] = useState(() => ({
		srcData,
		viewport,
	}));

	if (
		prevRectSource.srcData !== srcData ||
		prevRectSource.viewport !== viewport
	) {
		setPrevRectSource({
			srcData,
			viewport,
		});

		setCropRect(
			srcData && viewport ? getInitCropRect(srcData, viewport) : null,
		);
	}

	const canvasGetBlob = useAtomValue(canvasGetBlobAtom);

	const runCrop = useCallback(async () => {
		if (canvasGetBlob && cropRect && srcData) {
			try {
				const { width, height } = srcData;

				const data = await canvasGetBlob();

				const cropNormRect = getCropNormRect(cropRect, width, height);

				const dataUrl = window.URL.createObjectURL(data);

				const newData = await cropImg(dataUrl, cropNormRect);

				window.URL.revokeObjectURL(dataUrl);

				setSrcAndEmptyFigures({
					...srcData,
					dataUrl: newData.dataUrl,
					width: newData.width,
					height: newData.height,
				});

				returnToDraw();
			} catch (error) {
				err(String(error));
			}
		}
	}, [
		cropRect,
		returnToDraw,
		setSrcAndEmptyFigures,
		srcData,
		err,
		canvasGetBlob,
	]);

	return (
		<LayoutBoard
			left={(
				<SidebarCard>
					<div className={styles['CropPageSidebar']}>
						<Button
							text="Применить"
							onClick={runCrop}
						/>
						<Button
							text="Отмена"
							variant="secondary"
							onClick={returnToDraw}
						/>
					</div>
				</SidebarCard>
			)}
			right={null}
		>
			{cropRect !== null && (
				<CanvasBoard>
					<CanvasWrap srcUid={srcUid} />
					<Curtain cropRect={cropRect} />
					<ResizeFigure
						rect={cropRect}
						setRect={setCropRect}
					/>
				</CanvasBoard>
			)}
		</LayoutBoard >
	);
};

export default Crop;
