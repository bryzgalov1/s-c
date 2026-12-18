import type { TRect } from "../types";

const getNormRect = (rect: TRect): TRect => {
    let { x1, y1, x2, y2 } = rect;
    if (x1 > x2) {
        [x1, x2] = [x2, x1];
    }
    if (y1 > y2) {
        [y1, y2] = [y2, y1];
    }
    return {
        x1, y1, x2, y2
    };
};

export default getNormRect;
