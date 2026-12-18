import React, { useCallback, useMemo, type CSSProperties } from 'react';

import styles from './style.module.css';

type TProps = {
	id?: string;
	value?: number;

	min?: number;
	max?: number;
	step?: number;

	onChange?: (value: number) => void;
};

const InputNumber = (props: TProps) => {
	const {
		id,
		value = 0,

		min,
		max,
		step = 1,

		onChange = () => { },
	} = props;

	const clampValue = useCallback((num: number) => {
		let result = num;
		if (min !== undefined && result < min) {
			result = min;
		}
		if (max !== undefined && result > max) {
			result = max;
		}
		return result;
	}, [
		min,
		max,
	]);

	const changeValue = useCallback((num: number) => {
		onChange(clampValue(num));
	}, [
		clampValue,
		onChange,
	]);

	// Автоширина поля по числу цифр, как в InputTextArea.
	const fieldStyle = useMemo(() => {
		const length = `${value}`.length;
		const obj: CSSProperties = {
			width: `${length + 3}ch`,
		};
		return obj;
	}, [
		value,
	]);

	const onFieldChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
		const field = event.target;
		// Оставляем только цифры, пустое поле превращаем в 0.
		const digits = field.value.replace(/\D/g, '');
		const next = digits === '' ? 0 : Number(digits);
		if (!Number.isFinite(next)) {
			return;
		}
		const clamped = clampValue(next);
		if (field.value !== `${clamped}`) {
			// Сбрасываем буквы/ведущие нули сразу, каретку возвращаем в конец.
			field.value = `${clamped}`;
		}
		onChange(clamped);
	};

	const onFieldKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => {
		if (event.key === 'ArrowUp') {
			event.preventDefault();
			changeValue(value + step);
		} else if (event.key === 'ArrowDown') {
			event.preventDefault();
			changeValue(value - step);
		} else if (event.key === 'Enter') {
			event.preventDefault();
		}
	};

	const onFieldClick: React.MouseEventHandler<HTMLInputElement> = (event) => {
		event.currentTarget.focus();
		event.currentTarget.select();
	};

	const onIncrement = () => {
		changeValue(value + step);
	};

	const onDecrement = () => {
		changeValue(value - step);
	};

	return (
		<div className={styles.InputNumber}>
			<input
				className={styles.InputNumber__field}
				style={fieldStyle}
				type="text"
				inputMode="numeric"
				role="spinbutton"
				aria-valuenow={value}
				aria-valuemin={min}
				aria-valuemax={max}
				id={id}
				value={`${value}`}
				onChange={onFieldChange}
				onKeyDown={onFieldKeyDown}
				onClick={onFieldClick}
			/>
			<div className={styles.InputNumber__buttons}>
				<button
					className={styles.InputNumber__button}
					type="button"
					aria-label="Увеличить"
					disabled={max !== undefined && value >= max}
					onMouseDown={(event) => event.preventDefault()}
					onClick={onIncrement}
				>
					▲
				</button>
				<button
					className={styles.InputNumber__button}
					type="button"
					aria-label="Уменьшить"
					disabled={min !== undefined && value <= min}
					onMouseDown={(event) => event.preventDefault()}
					onClick={onDecrement}
				>
					▼
				</button>
			</div>
		</div>
	);
};

export default InputNumber;
