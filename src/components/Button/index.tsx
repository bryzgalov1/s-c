import type { ReactNode } from "react";
import clsx from "clsx";

import styles from './style.module.css';

type TButtonVariant =
	| 'primary'
	| 'secondary'
	| 'ghost'
	| 'danger'
	| 'icon'
	| 'icon-danger';

type TProps = {
	text?: string;
	children?: ReactNode;
	variant?: TButtonVariant;
	disabled?: boolean;
	title?: string;
	onClick?: () => void;
};

const Button = (props: TProps) => {
	const {
		text,
		children,
		variant = 'primary',
		disabled = false,
		title,
		onClick = () => { },
	} = props;

	const className = clsx(styles.button, styles[`button--${variant}`]);

	return (
		<button
			className={className}
			type="button"
			title={title}
			aria-label={text ?? title}
			disabled={disabled}
			onClick={onClick}
		>
			{children ?? text}
		</button>
	);
};

export default Button;
