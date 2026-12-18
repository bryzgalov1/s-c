import React from 'react';
import clsx from 'clsx';

import { type TRect } from '../../../types';
import styles from './styles.module.css';
import getNormRect from '../../../utils/getNormRect';

type TProps = {
    rect: TRect;
    drag?: boolean;
    focused?: boolean;
};

const Rectangle = (props: TProps) => {
    const {
        rect,
        drag,
        focused = false,
    } = props;

    const normRect = getNormRect(rect);

    const className = clsx({
        [styles['Rectangle']]: true,
        [styles['Rectangle--drag']]: drag,
        [styles['Rectangle--focused']]: focused,
    });

    const { x1, y1, x2, y2 } = normRect;

    const width = x2 - x1;
    const height = y2 - y1;

    const style: React.CSSProperties = {
        width: `${width}px`,
        height: `${height}px`,
    };

    return (
        <div
            className={className}
            style={style}
        />
    );
};

export default Rectangle;
