import { useMemo, type CSSProperties, type FC } from 'react';

import type { TCSSPropertyColor } from '../../../types';

import styles from './InputColorItem.module.css';

interface IProps {
    selected: boolean;
    color: TCSSPropertyColor;
    onClick: (color: TCSSPropertyColor) => void;
};

const InputColorItem: FC<IProps> = ({ selected, color, onClick }) => {
    const click = () => {
        onClick(color)
    };

    const className = selected
        ? `${styles.InputColorItem} ${styles['InputColorItem--selected']}`
        : styles.InputColorItem;

    const style = useMemo(() => {
        const obj: CSSProperties = {
            backgroundColor: `${color}`
        };
        return obj;
    }, [color]);

    return (
        <div
            className={className}
            onClick={click}
            style={style}
        />
    );
};

export default InputColorItem;
