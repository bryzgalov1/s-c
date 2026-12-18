import { useParams } from 'react-router-dom';

import LayoutBoard from '../../components/LayoutBoard';
import DrawSidebar from '../../blocks/DrawSidebar';
import FiguresPanel from '../../blocks/FiguresPanel';
import CanvasBoard from '../../blocks/CanvasBoard';
import CanvasWrap from '../../components/CanvasWrap';
import HoveredFigure from '../../blocks/HoveredFigure';
import DragFigure from '../../blocks/DragFigure';

const Draw = () => {
	const params = useParams();

	const srcUid = params.srcUid!;

	return (
		<>
			<LayoutBoard
				left={(
					<DrawSidebar
						srcUid={srcUid}
					/>
				)}
				right={(
					<FiguresPanel
						srcUid={srcUid}
					/>
				)}
			>
				<CanvasBoard>
					<CanvasWrap
						srcUid={srcUid}
					/>
					<HoveredFigure
						srcUid={srcUid}
					/>
					<DragFigure
						srcUid={srcUid}
					/>
				</CanvasBoard>
			</LayoutBoard>
		</>
	);
};

export default Draw;
