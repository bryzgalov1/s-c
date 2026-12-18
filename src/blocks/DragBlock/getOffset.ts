import type { TPosition } from "../../types";

const getOffset = (clientPositionStart: TPosition, clientPosition: TPosition): TPosition => {
	const [clientPositionX, clientPositionY] = clientPosition;
	const [clientPositionStartX, clientPositionStartY] = clientPositionStart;

	const offsetX = clientPositionX - clientPositionStartX;
	const offsetY = clientPositionY - clientPositionStartY;

	return [offsetX, offsetY];
};

export default getOffset;
