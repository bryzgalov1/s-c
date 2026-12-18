type TFormatDateTokens = 'yyyy' | 'yy' | 'mm' | 'dd' | 'hh' | 'mi' | 'ss';

const pad = (value: number): string => String(value).padStart(2, '0');

/**
 * Формирует строку из даты по шаблону.
 * Токены: yyyy — год, yy — год (2 цифры), mm — месяц, dd — день,
 * hh — часы, mi — минуты, ss — секунды.
 * Остальные символы шаблона (дефисы и т.п.) переносятся в результат как есть.
 *
 * @example
 * getFormatDateStrings(new Date(), 'yyyy-mm-dd--ss'); // '2026-10-02--42'
 * getFormatDateString(new Date(), 'yyyy-mm-dd--hh-mi-ss'); // '2026-10-02--09-05-07'
 */
const getFormatDateString = (date: Date, template: string): string => {
	const values: Record<TFormatDateTokens, string> = {
		yyyy: String(date.getFullYear()),
		yy: pad(date.getFullYear() % 100),
		mm: pad(date.getMonth() + 1),
		dd: pad(date.getDate()),
		hh: pad(date.getHours()),
		mi: pad(date.getMinutes()),
		ss: pad(date.getSeconds()),
	};

	return template.replace(/yyyy|yy|mm|dd|hh|mi|ss/g, (token) => {
		return values[token as TFormatDateTokens];
	});
};

export default getFormatDateString;
