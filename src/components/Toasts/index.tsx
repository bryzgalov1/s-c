import { useCallback, useEffect } from 'react';
import { useAtomValue, useSetAtom } from 'jotai';

import { toastsAtom, removeToastAtom } from '../../store/toastsAtom';
import type { TToast } from '../../store/toastsAtom';

import styles from './style.module.css';

// Сколько миллисекунд тост висит, прежде чем скрыться сам.
const TOAST_DURATION = 4000;

type TToastItemProps = {
    toast: TToast;
};

// Один тост: собственный таймер авто-скрытия и кнопка «✕».
const ToastItem = (props: TToastItemProps) => {
    const { toast } = props;

    const removeToast = useSetAtom(removeToastAtom);

    const hide = useCallback(() => {
        removeToast(toast.uid);
    }, [
        removeToast,
        toast.uid,
    ]);

    useEffect(() => {
        const timerId = window.setTimeout(hide, TOAST_DURATION);
        return () => {
            window.clearTimeout(timerId);
        };
    }, [hide]);

    const className = styles.Toast + ' ' + styles[`Toast--${toast.kind}`];

    return (
        <div
            className={className}
            role={toast.kind === 'err' ? 'alert' : 'status'}
        >
            <span className={styles.Toast__msg}>
                {toast.msg}
            </span>
            <button
                className={styles.Toast__close}
                type="button"
                title="Закрыть"
                aria-label="Закрыть сообщение"
                onClick={hide}
            >
                ✕
            </button>
        </div>
    );
};

// Столбик тостов сверху по центру. Монтируется в AppRoutes
// вне ErrorBoundary и Suspense: переживает смену маршрута и ошибки страниц.
const Toasts = () => {
    const toasts = useAtomValue(toastsAtom);

    if (toasts.length === 0) {
        return null;
    }

    return (
        <div className={styles.Toasts}>
            {toasts.map((toast) => (
                <ToastItem
                    key={toast.uid}
                    toast={toast}
                />
            ))}
        </div>
    );
};

export default Toasts;
