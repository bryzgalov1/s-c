import { useCallback } from "react";
import { useSetAtom } from "jotai";

import { addToastAtom } from "../store/toastsAtom";
import getUid from "../utils/getUid";

type TBeep = {
    err: (msg: string) => void;
    info: (msg: string) => void;
};

type TUse = () => TBeep;

// «Бипы» — сообщения-тосты. Каждый вызов добавляет тост в очередь
// (стопка умеет показывать несколько одновременно).
// uid генерим здесь, как в useFigures: write-функции атомов чистые.
const useBeep: TUse = () => {
    const addToast = useSetAtom(addToastAtom);

    const err = useCallback((msg: string) => {
        addToast({
            uid: getUid(),
            kind: 'err',
            msg,
        });
    }, [addToast]);

    const info = useCallback((msg: string) => {
        addToast({
            uid: getUid(),
            kind: 'info',
            msg,
        });
    }, [addToast]);

    return {
        err,
        info,
    };
};

export default useBeep;
