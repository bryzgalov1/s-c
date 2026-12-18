import React from 'react';

import styles from './style.module.css';

type TProps = {
	id?: string;
	value: string;
	onChange?: (value: string) => void;
	onCopy?: () => void;
};

const InputTextArea = (props: TProps) => {
	const {
		id,
		value,
		onChange,
		onCopy,
	} = props;

	const onChangeCallback = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
		if (onChange) {
			const { value } = event.target;
			onChange(value);
		}
	};

	const initInput = (event: React.MouseEvent<HTMLTextAreaElement, MouseEvent>) => {
		event.currentTarget.focus();
		event.currentTarget.select();
	};

	return (
		<textarea
			className={styles['InputTextArea']}
			id={id}
			value={value}
			onChange={onChangeCallback}
			onClick={initInput}
			onCopy={onCopy}
		/>
	);
};

export default InputTextArea;
