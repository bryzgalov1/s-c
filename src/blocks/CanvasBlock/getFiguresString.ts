import type { TFigure } from "../../types";

function getFiguresString(figures: TFigure[]): string {
	return JSON.stringify(figures, (_, value: unknown) => {
		if (value && typeof value === 'object' && !Array.isArray(value)) {
			const source = value as Record<string, unknown>;
			return Object.keys(source)
				.sort()
				.reduce<Record<string, unknown>>((sorted, key) => {
					sorted[key] = source[key];
					return sorted;
				}, {});
		}
		return value;
	});
}

export default getFiguresString;
