import { memo } from "react";

import useSrcData from "../../hooks/useSrcData";
import CanvasBlock from "../../blocks/CanvasBlock/index";

import styles from './style.module.css';

type TProps = {
	srcUid: string;
};

const CanvasWrap = (props: TProps) => {
	const { srcUid } = props;
	const srcData = useSrcData(srcUid);

	if (srcData) {
		const { width, height, dataUrl } = srcData;
		return (
			<div
				className={styles['CanvasWrap']}
				style={{ width: `${width}px`, height: `${height}px` }}
			>
				<CanvasBlock
					width={width}
					height={height}
					dataUrl={dataUrl}
					srcUid={srcUid}
				/>
			</div>
		);
	}

	return null
};

export default memo(CanvasWrap);
