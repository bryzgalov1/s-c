import { useAtomValue } from "jotai";

import ConfigFigureForm from "./ConfigFigureForm";
import SidebarCard from "../../components/SidebarCard";
import { focusedFigureUidAtom } from "../../store/focusedFigureUidAtom";

type TProps = {
	srcUid: string;
};

const ConfigFigure = (props: TProps) => {
	const {
		srcUid,
	} = props;

	const focusedFigureUid = useAtomValue(focusedFigureUidAtom);

	return (
		<>
			{focusedFigureUid !== "" && (
				<SidebarCard>
					<ConfigFigureForm
						srcUid={srcUid}
						figureUid={focusedFigureUid}
					/>
				</SidebarCard>
			)}
		</>
	);
};

export default ConfigFigure;

