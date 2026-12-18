import { useEffect, useRef } from 'react';

// rAF-цикл живёт только пока isActive === true: запускается на старте
// (pointerdown) и останавливается на окончании (pointerup). Callback хранится
// в ref, поэтому смена его identity не пересоздаёт цикл.
const useTick = (callback: () => void, isActive = true) => {
    const callbackRef = useRef(callback);

    useEffect(() => {
        callbackRef.current = callback;
    }, [
        callback,
    ]);

    useEffect(() => {
        if (!isActive) {
            return undefined;
        }

        let requestID: number | undefined = undefined;

        const step = () => {
            callbackRef.current();
            requestID = window.requestAnimationFrame(step);
        };

        requestID = window.requestAnimationFrame(step);

        return () => {
            if (requestID) {
                cancelAnimationFrame(requestID);
            }
        };
    }, [
        isActive,
    ]);
};

export default useTick;
